"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { MathUtils, type Group, type ShaderMaterial } from "three";
import gsap from "gsap";
import { fragmentShader, sculpture, vertexShader } from "./metal";
import type { StageProps } from "./Stage";

const Lab = lazy(() => import("./Lab"));
const CareerScenes = lazy(() => import("./CareerScenes"));
const Processor = lazy(() => import("./Processor"));

type Props = StageProps & {
  visible: boolean;
  setReady: (ready: boolean) => void;
  setFailed: (failed: boolean) => void;
};

function Clock({ visible, setReady, setFailed, lab, timeline }: Props) {
  const { advance, gl, setDpr, size } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = () => setFailed(true);
    canvas.addEventListener("webglcontextlost", lost);
    if (!visible) return () => canvas.removeEventListener("webglcontextlost", lost);
    let last = 0,
      ticks = 0,
      slow = 0;
    const interval = timeline && matchMedia("(pointer: coarse)").matches ? 1 / 32 : 1 / 65;
    function tick(time: number) {
      // Keep the static hero visible until the intro finishes. Rendering WebGL
      // behind the opaque overlay can queue up frames and stall the reveal.
      if (
        document.hidden ||
        document.documentElement.hasAttribute("data-entering") ||
        time - last < interval
      )
        return;
      if (time - last > interval * 2.25 && ticks > 4) slow++;
      if (++ticks === 55 && slow > 25) setDpr(0.85);
      last = time;
      advance(time, false);
      if (ticks === 1) setReady(true);
    }
    let dirty = false;
    function drawOnce(time: number) {
      dirty = false;
      last = 0;
      tick(time);
    }
    function prime(time: number) {
      tick(time);
      // The composer attaches its passes after the first frame.
      if (ticks >= 3) gsap.ticker.remove(prime);
    }
    const redraw = () => {
      if (!dirty) gsap.ticker.add(drawOnce, true);
      dirty = true;
    };
    if (lab?.paused) {
      // Render paused frames only on input, resize or a change of settings.
      gsap.ticker.add(prime);
      canvas.addEventListener("pointermove", redraw);
      canvas.addEventListener("pointerleave", redraw);
      window.addEventListener("resize", redraw);
    } else gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.remove(prime);
      gsap.ticker.remove(drawOnce);
      canvas.removeEventListener("pointermove", redraw);
      canvas.removeEventListener("pointerleave", redraw);
      window.removeEventListener("resize", redraw);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [visible, advance, gl, setDpr, size, setReady, setFailed, lab, timeline]);
  return null;
}

type SculptureProps = {
  piece: number;
  small: boolean;
  light: boolean;
  gold: boolean;
};

function Metal({ piece, small, light, gold }: SculptureProps) {
  const material = useRef<ShaderMaterial>(null);
  const geometry = useMemo(() => sculpture(piece, small), [piece, small]);
  const uniforms = useMemo(
    () => ({ time: { value: 0 }, lightMode: { value: 0 }, gold: { value: 0 } }),
    [],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((_, dt) => {
    const u = material.current!.uniforms;
    u.time.value += Math.min(0.05, dt);
    u.lightMode.value = Number(light);
    u.gold.value = Number(gold);
  });
  return (
    <mesh geometry={geometry}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

function Sculpture(props: SculptureProps) {
  const mesh = useRef<Group>(null);
  const elapsed = useRef(0);
  const movement = useRef({ x: 0, y: 0, dragX: 0, dragY: 0 });
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    let drag: { x: number; y: number } | null = null;
    const state = movement.current;
    function point(e: PointerEvent) {
      if (e.pointerType === "mouse") {
        state.x = e.clientX / window.innerWidth - 0.5;
        state.y = e.clientY / window.innerHeight - 0.5;
      }
      if (!drag) return;
      state.dragX += (e.clientX - drag.x) * 0.012;
      state.dragY += (e.clientY - drag.y) * 0.012;
      drag = { x: e.clientX, y: e.clientY };
    }
    function down(e: PointerEvent) {
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY };
    }
    function up() {
      drag = null;
    }
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("lostpointercapture", up);
    window.addEventListener("pointermove", point);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("lostpointercapture", up);
      window.removeEventListener("pointermove", point);
    };
  }, [gl]);
  useFrame(({ camera }, dt) => {
    const obj = mesh.current!,
      m = movement.current;
    const delta = Math.min(0.05, dt);
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const t = (elapsed.current += delta);
    const entrance = Math.exp(-t * 7);
    obj.scale.setScalar(1 - entrance * 0.17);
    const ease = (a: number, b: number) => MathUtils.damp(a, b, 5, delta);
    obj.rotation.y = ease(
      obj.rotation.y,
      0.11 + 0.21 * Math.sin(t * 0.32) + m.x * 0.46 + m.dragX + scroll * 1.4,
    );
    obj.rotation.x = ease(obj.rotation.x, -0.13 + 0.16 * Math.cos(t * 0.42) + m.y * 0.42 + m.dragY);
    obj.rotation.z = 0.27 + 0.09 * Math.sin(t * 0.28) + scroll * 0.66 - entrance * 0.29;
    obj.position.y = Math.sin(t * 0.88) * 0.085 + scroll * 0.54;
    camera.position.x = ease(camera.position.x, m.x * 0.55);
    camera.position.y = ease(camera.position.y, -m.y * 0.42);
    camera.lookAt(0, 0, 0);
  });
  return (
    <group ref={mesh}>
      {props.piece === 3 ? <Processor gold={props.gold} light={props.light} /> : <Metal {...props} />}
    </group>
  );
}

export default function Renderer(props: Props) {
  const { resolvedTheme } = useTheme();
  const [small] = useState(() => window.matchMedia("(max-width: 760px), (pointer: coarse)").matches);
  const [gold, setGold] = useState(() => document.documentElement.hasAttribute("data-bat"));
  useEffect(() => {
    const observer = new MutationObserver(() =>
      setGold(document.documentElement.hasAttribute("data-bat")),
    );
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-bat"] });
    return () => observer.disconnect();
  }, []);
  const light = resolvedTheme === "light" && !gold;
  return (
    <Canvas
      frameloop="never"
      dpr={[1, props.timeline && small ? 1 : props.timeline || small ? 1.25 : 1.65]}
      orthographic={props.timeline}
      camera={
        props.timeline
          ? { position: [0, 0, 1000], near: 1, far: 2000 }
          : { position: [0, 0, 16], fov: 34 }
      }
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      style={{ touchAction: "pan-y", pointerEvents: props.timeline ? "none" : "auto" }}
    >
      <Suspense fallback={null}>
        <Clock key={String(gold) + String(light)} {...props} />
        {props.timeline ? (
          <CareerScenes gold={gold} light={light} />
        ) : props.lab ? (
          <Lab lab={props.lab} small={small} gold={gold} light={light} />
        ) : (
          <Sculpture
            key={props.piece}
            piece={props.piece ?? 0}
            small={small}
            gold={gold}
            light={light}
          />
        )}
      </Suspense>
    </Canvas>
  );
}
