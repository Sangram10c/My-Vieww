"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentRef } from "react";
import { OrbitControls } from "@react-three/drei/core/OrbitControls";
import { useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Color, MathUtils, Vector3, type Group, type ShaderMaterial } from "three";
import { modules } from "../Playground";
import { Network } from "./Network";
import type { StageProps } from "./Stage";

type Settings = NonNullable<StageProps["lab"]>;

const vertex = `
  uniform float t, mode;
  uniform vec2 mouse;
  varying float wave, edge;
  void main() {
    vec3 p=position;
    vec3 dir=normalize(p);
    wave=sin(4.*dir.x+2.*sin(dir.z*4.+t)+t)*cos(5.*dir.y+t*.68)
        +.44*cos(7.*(dir.x-dir.z)+t*1.3)*sin(9.*dir.y-t);
    p+=dir*(wave*.24+.035*sin(22.*dir.y+2.*wave+t));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    if(mode>1.5) {
      vec2 delta=mouse-mv.xy;
      mv.xy+=delta*(.63*exp(-dot(delta,delta)*.65));
      mv.xyz*=1.+.11*sin(wave*3.+t);
    }
    edge=1.-max(0.,dot(normalize(normalMatrix*dir),normalize(-mv.xyz)));
    gl_Position=projectionMatrix*mv;
    gl_PointSize=2.45;
  }
`;
const fragment = `
  uniform vec3 tint,ice;
  uniform float mode,t;
  varying float wave,edge;
  void main() {
    float filaments=pow(.5+.5*cos(wave*24.+edge*8.-t*2.),7.);
    vec3 glow=mix(tint,ice,smoothstep(-.72,.88,wave));
    vec3 c=glow*(.24+.4*wave+.6*edge)+glow*filaments*.82;
    c+=vec3(1.,.88,1.)*pow(edge,3.)*1.7;
    if(mode>.5) c+=glow*(.45+.4*filaments);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }
`;

function Core({
  mode,
  paused,
  small,
  tint,
  ice,
}: {
  mode: number;
  paused: boolean;
  small: boolean;
  tint: string;
  ice: string;
}) {
  const group = useRef<Group>(null);
  const surface = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      t: { value: 0 },
      mode: { value: 0 },
      tint: { value: new Color() },
      ice: { value: new Color() },
      mouse: { value: [0, 0] },
    }),
    [],
  );
  useFrame(({ pointer, viewport }, dt) => {
    const u = surface.current!.uniforms;
    u.tint.value.set(tint);
    u.ice.value.set(ice);
    u.mode.value = mode;
    u.mouse.value[0] = (pointer.x * viewport.width) / 2;
    u.mouse.value[1] = (pointer.y * viewport.height) / 2;
    if (!paused) u.t.value += Math.min(0.05, dt);
    group.current!.rotation.y = u.t.value * 0.17;
    group.current!.position.y = Math.sin(u.t.value) * 0.08;
  });
  const shader = (
    <shaderMaterial
      ref={surface}
      uniforms={uniforms}
      vertexShader={vertex}
      fragmentShader={fragment}
      wireframe={mode === 1}
    />
  );
  return (
    <group ref={group}>
      {mode === 2 ? (
        <points>
          <sphereGeometry args={[1.49, small ? 68 : 128, small ? 54 : 95]} />
          {shader}
        </points>
      ) : (
        <mesh>
          <icosahedronGeometry args={[1.42, mode === 1 ? 12 : small ? 29 : 52]} />
          {shader}
        </mesh>
      )}
      {mode !== 0 && (
        <mesh>
          <icosahedronGeometry args={[0.81, 2]} />
          <meshBasicMaterial color={ice} wireframe transparent opacity={0.27} />
        </mesh>
      )}
    </group>
  );
}

function ModuleModel({ i, active, tint }: { i: number; active: boolean; tint: string }) {
  const metal = (
    <meshStandardMaterial
      color={active ? tint : "#c3bfef"}
      metalness={0.56}
      roughness={0.26}
      emissive={tint}
      emissiveIntensity={active ? 0.48 : 0.06}
    />
  );
  if (i === 0)
    return (
      <>
        <mesh>
          <boxGeometry args={[0.8, 0.6, 0.12]} />
          {metal}
        </mesh>
        <mesh position={[0, -0.05, 0.066]}>
          <planeGeometry args={[0.68, 0.39]} />
          <meshBasicMaterial color="#191831" />
        </mesh>
        {[-1, 0, 1].map((n) => (
          <mesh key={n} position={[-0.065 + 0.055 * n, -0.05 + n * 0.09, 0.07]}>
            <boxGeometry args={[0.45 - 0.09 * Math.abs(n), 0.04, 0.01]} />
            <meshBasicMaterial color={n === 0 ? tint : "#ede9ff"} />
          </mesh>
        ))}
      </>
    );
  if (i === 1 || i === 2)
    return (
      <>
        {[-1, 0, 1].map((n) => (
          <group key={n} position-y={0.24 * n}>
            <mesh>
              {i === 1 ? (
                <boxGeometry args={[0.72, 0.18, 0.54]} />
              ) : (
                <cylinderGeometry args={[0.34, 0.34, 0.18, 24]} />
              )}
              {metal}
            </mesh>
            {i === 1 && (
              <mesh position={[-0.185, 0, 0.275]}>
                <boxGeometry args={[0.17, 0.06, 0.01]} />
                <meshBasicMaterial color="#252236" />
              </mesh>
            )}
          </group>
        ))}
      </>
    );
  if (i === 3)
    return (
      <>
        <mesh>
          <sphereGeometry args={[0.1, 12, 10]} />
          {metal}
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side} rotation-z={side < 0 ? Math.PI : 0}>
            {[0.235, 0.415].map((r) => (
              <mesh key={r} rotation-z={-0.97}>
                <torusGeometry args={[r, 0.043, 8, 24, 1.94]} />
                {metal}
              </mesh>
            ))}
          </group>
        ))}
      </>
    );
  return (
    <>
      <mesh>
        <icosahedronGeometry args={[0.275]} />
        {metal}
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.46]} />
        <meshBasicMaterial color={tint} wireframe />
      </mesh>
    </>
  );
}

function Satellite({ i, lab, tint }: { i: number; lab: Settings; tint: string }) {
  const node = useRef<Group>(null);
  const shape = useRef<Group>(null);
  const [hover, highlight] = useState(false);
  const active = lab.selected === i || hover;
  const phase = useRef(i * Math.PI * 0.4 + 0.19);
  // Keep labels in the canvas container without mounting separate React roots
  // each time someone jumps between the contact form and the hero.
  const canvas = useThree((state) => state.gl.domElement);
  const point = useMemo(() => new Vector3(), []);
  const label = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = document.createElement("span");
    el.className = "module-label";
    el.textContent = modules[i][0];
    canvas.parentElement?.appendChild(el);
    label.current = el;
    return () => {
      el.remove();
      label.current = null;
    };
  }, [canvas, i]);
  useLayoutEffect(() => {
    label.current?.classList.toggle("selected", active);
  }, [active]);
  useFrame(({ camera, size }, dt) => {
    const delta = Math.min(0.05, dt);
    if (!lab.paused) phase.current += delta * 0.074;
    const a = phase.current;
    node.current!.position.set(3.48 * Math.cos(a), 2.89 * Math.sin(a), 1.15 * Math.sin(a + 0.8));
    if (label.current) {
      node.current!.localToWorld(point.set(0, -0.72, 0)).project(camera);
      const x = ((point.x + 1) * size.width) / 2;
      const y = ((1 - point.y) * size.height) / 2;
      label.current.style.transform = "translate3d(" + x + "px," + y + "px,0) translate(-50%,-50%)";
    }
    shape.current!.quaternion.copy(camera.quaternion);
    shape.current!.rotateX(i === 3 ? 0 : 0.26);
    shape.current!.rotateY(i === 4 ? a * 4 : 0.42 * Math.sin(a * 4));
    shape.current!.rotateZ(0.13 * Math.cos(a * 5));
    const scale = lab.paused
      ? Number(active) * 0.4 + 1
      : MathUtils.damp(shape.current!.scale.x, active ? 1.4 : 1, 9, delta);
    shape.current!.scale.setScalar(scale);
  });
  return (
    <group ref={node}>
      <group ref={shape}>
        <ModuleModel i={i} tint={tint} active={active} />
      </group>
      <mesh
        onPointerEnter={() => highlight(true)}
        onPointerLeave={() => highlight(false)}
        onClick={(e) => {
          if (e.delta < 7) lab.select(i);
        }}
      >
        <sphereGeometry args={[0.58, 12, 12]} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  );
}

function Dust({ small, paused, color }: { small: boolean; paused: boolean; color: string }) {
  const dust = useRef<Group>(null);
  const coords = useMemo(() => {
    const list = new Float32Array((small ? 240 : 740) * 3);
    for (let i = 0; i < list.length; i++)
      list[i] = ((Math.sin(i * 432.7) * 4871.331) % 1) * (i % 3 === 2 ? 4.3 : 8);
    return list;
  }, [small]);
  useFrame((_, dt) => {
    if (!paused) dust.current!.rotation.z += Math.min(dt, 0.05) * 0.025;
  });
  return (
    <group ref={dust}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[coords, 3]} />
        </bufferGeometry>
        <pointsMaterial color={color} transparent opacity={0.67} size={0.025} sizeAttenuation />
      </points>
    </group>
  );
}

export default function Lab({
  lab,
  small,
  light,
  gold,
}: {
  lab: Settings;
  small: boolean;
  light: boolean;
  gold: boolean;
}) {
  const orbit = useRef<ComponentRef<typeof OrbitControls>>(null);
  const canvas = useThree((state) => state.gl.domElement);
  const aspect = useThree((state) => state.size.width / state.size.height);
  const palette = light
    ? ["#6225df", "#3b49bd", "#006f9c", "#b22985", "#00765c"]
    : ["#af85ff", "#658aff", "#5bd9f1", "#ee8add", "#7cf2c4"];
  const tint = gold ? "#f5c518" : palette[lab.selected];
  const ice = gold ? "#ffdf82" : light ? "#3a66dc" : "#68e1ff";
  // After OrbitControls (-1), update the projection used by the labels
  // before the scene draws. A paused drag may only render a single frame.
  useFrame(({ camera }) => camera.updateMatrixWorld(), -0.5);
  useEffect(() => {
    orbit.current?.reset();
  }, [lab.reset]);
  return (
    <>
      <fog attach="fog" args={[light ? "#eeeaf7" : "#090914", 17, 25]} />
      <OrbitControls
        domElement={canvas}
        ref={orbit}
        enablePan={false}
        enableZoom={false}
        enableDamping={!lab.paused}
        rotateSpeed={0.65}
        minPolarAngle={0.58}
        maxPolarAngle={2.55}
      />
      <ambientLight intensity={0.78} />
      <directionalLight color="white" position={[-5, 8, 6]} intensity={4} />
      <pointLight color={tint} intensity={48} position={[3, 0, 3]} />
      <pointLight color={ice} intensity={46} position={[-3, -1.5, 2]} />
      <group scale={Math.min(1, aspect * 1.03)}>
        {lab.effect === 3 ? (
          <Network paused={lab.paused} tint={tint} ice={ice} />
        ) : (
          <Core mode={lab.effect} paused={lab.paused} small={small} tint={tint} ice={ice} />
        )}
        <Dust small={small} paused={lab.paused} color={tint} />
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0.56 + i * 0.45, -0.24 + i * 0.22, i * 0.4]}>
            <torusGeometry args={[3.43 + i * 0.34, 0.008, 4, 120]} />
            <meshBasicMaterial color={tint} transparent opacity={i === 0 ? 0.56 : 0.23} />
          </mesh>
        ))}
        {modules.map(([name], i) => (
          <Satellite key={name} i={i} lab={lab} tint={tint} />
        ))}
      </group>
      {!small && !light && (
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.78} intensity={0.28} mipmapBlur levels={4} />
        </EffectComposer>
      )}
    </>
  );
}
