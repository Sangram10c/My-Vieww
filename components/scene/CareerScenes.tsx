"use client";

import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei/core/RoundedBox";
import { CatmullRomCurve3, Group, InstancedMesh, MathUtils, Object3D, Shape, Vector3 } from "three";

// One orthographic canvas spans the artwork column. Each model tracks its own
// layout slot, so text wrapping and font changes can move it independently.
function Illustration({ name, children }: { name: string; children: ReactNode }) {
  const root = useRef<Group>(null);
  const pose = useRef<Group>(null);
  const { gl, size } = useThree();
  const target = useRef({ x: 0, y: 0, top: 0, height: 0, time: 0 });
  useLayoutEffect(() => {
    const canvas = gl.domElement;
    const row = canvas.closest(".timeline")!.querySelector<HTMLElement>('[data-scene="' + name + '"]')!;
    const slot = row.querySelector<HTMLElement>(".role-art")!;
    const state = target.current;
    function align() {
      const rect = slot.getBoundingClientRect();
      const bounds = canvas.getBoundingClientRect();
      state.top = rect.top + scrollY;
      state.height = rect.height;
      root.current!.position.set(
        rect.left - bounds.left + (rect.width - size.width) / 2,
        bounds.top - rect.top + (size.height - rect.height) / 2,
        0,
      );
      root.current!.scale.setScalar(Math.min(rect.height / 4.6, rect.width / 6.1));
    }
    function follow(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const box = row.getBoundingClientRect();
      state.x = (e.clientX - box.left) / box.width - 0.5;
      state.y = (e.clientY - box.top) / box.height - 0.5;
    }
    function reset() {
      state.x = 0;
      state.y = 0;
    }
    align();
    const observer = new ResizeObserver(align);
    observer.observe(row);
    observer.observe(slot);
    observer.observe(document.body);
    row.addEventListener("pointermove", follow);
    row.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      row.removeEventListener("pointermove", follow);
      row.removeEventListener("pointerleave", reset);
    };
  }, [name, gl, size]);
  useFrame((_, dt) => {
    const state = target.current;
    const y = state.top - window.scrollY;
    const node = pose.current!;
    root.current!.visible = y < innerHeight && y + state.height > 0;
    if (!root.current!.visible) return;
    const delta = Math.min(dt, 0.06);
    state.time += delta;
    const progress = (y + state.height / 2) / innerHeight - 0.5;
    node.rotation.x = MathUtils.damp(node.rotation.x, state.y * 0.36 + progress * 0.24, 6, delta);
    node.rotation.y = MathUtils.damp(
      node.rotation.y,
      state.x * 0.68 + Math.sin(state.time * 0.83) * 0.23 + progress * 0.56,
      5,
      delta,
    );
    node.position.y = 0.12 + 0.092 * Math.sin(state.time * 1.55);
  });
  return (
    <group ref={root}>
      <group ref={pose}>{children}</group>
    </group>
  );
}

function ShoppingBag({ gold }: { gold: boolean }) {
  const handle = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(-0.66, 0.78, 0),
        new Vector3(-0.63, 1.57, 0),
        new Vector3(-0.41, 1.95, 0),
        new Vector3(0, 2.08, 0),
        new Vector3(0.41, 1.95, 0),
        new Vector3(0.63, 1.57, 0),
        new Vector3(0.66, 0.78, 0),
      ]),
    [],
  );
  const star = useMemo(() => {
    const path = new Shape();
    path.moveTo(0, 0.71);
    path.bezierCurveTo(0.12, 0.19, 0.17, 0.13, 0.65, 0);
    path.bezierCurveTo(0.17, -0.13, 0.12, -0.19, 0, -0.71);
    path.bezierCurveTo(-0.12, -0.19, -0.17, -0.13, -0.65, 0);
    path.bezierCurveTo(-0.17, 0.13, -0.12, 0.19, 0, 0.71);
    return path;
  }, []);
  const trim = gold ? "#fff3c5" : "#f8eeff";
  const body = gold ? "#da9200" : "#8550ec";
  return (
    <group position={[0, -0.48, 0]} rotation={[0.19, -0.48, -0.1]}>
      <RoundedBox args={[2.78, 2.24, 1.17]} radius={0.2} smoothness={5}>
        <meshPhysicalMaterial color={body} roughness={0.31} metalness={0.18} clearcoat={0.45} />
      </RoundedBox>
      <RoundedBox args={[2.46, 0.065, 0.84]} radius={0.032} position={[0, 1.108, 0]}>
        <meshStandardMaterial color={gold ? "#693400" : "#351268"} />
      </RoundedBox>
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 0, side * 0.61]}>
          <mesh>
            <tubeGeometry args={[handle, 48, 0.085, 12, false]} />
            <meshStandardMaterial color={trim} metalness={0.36} roughness={0.23} />
          </mesh>
          {[-0.66, 0.66].map((x) => (
            <mesh key={x} position={[x, 0.78, 0]}>
              <sphereGeometry args={[0.112, 16, 12]} />
              <meshStandardMaterial color={trim} metalness={0.5} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, -0.09, 0.59]}>
        <extrudeGeometry
          args={[star, { depth: 0.04, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3 }]}
        />
        <meshStandardMaterial color={trim} roughness={0.23} metalness={0.18} />
      </mesh>
    </group>
  );
}

const seamRows = [-0.225, -0.148, -0.071, 0.071, 0.148, 0.225];
const stitches = 56;
const radius = 1.56;

function CricketBall({ gold }: { gold: boolean }) {
  const ball = useRef<Group>(null);
  const thread = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const strand = new Object3D();
    seamRows.forEach((y, row) => {
      const r = Math.sqrt(radius ** 2 - y ** 2);
      for (let j = 0; j < stitches; j++) {
        const angle = (2 * Math.PI * (j + (row % 2) * 0.5)) / stitches;
        strand.position.set(Math.sin(angle) * r, y, Math.cos(angle) * r);
        strand.rotation.set(0, angle, Math.sign(y) * 0.18, "YXZ");
        strand.scale.set(0.069, 0.024, 0.023);
        strand.updateMatrix();
        thread.current!.setMatrixAt(row * stitches + j, strand.matrix);
      }
    });
    thread.current!.instanceMatrix.needsUpdate = true;
  }, []);
  const elapsed = useRef(0);
  useFrame((_, dt) => {
    const t = (elapsed.current += Math.min(dt, 0.05));
    ball.current!.rotation.set(
      0.35 * Math.sin(t * 0.75) + 0.16,
      t * 0.47,
      0.89 + 0.24 * Math.cos(t * 0.72),
      "ZXY",
    );
    ball.current!.position.y = 0.13 * Math.sin(t * 2.7);
  });
  const leather = gold ? "#d08800" : "#c32532";
  return (
    <group ref={ball}>
      <mesh>
        <sphereGeometry args={[radius, 72, 48]} />
        <meshPhysicalMaterial
          color={leather}
          roughness={0.39}
          clearcoat={0.62}
          clearcoatRoughness={0.23}
        />
      </mesh>
      {[-0.024, 0.024].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.025, 8, 96]} />
          <meshStandardMaterial color={leather} />
        </mesh>
      ))}
      <instancedMesh ref={thread} args={[undefined, undefined, stitches * seamRows.length]}>
        <sphereGeometry args={[1, 8, 5]} />
        <meshStandardMaterial color="#fff2cb" roughness={0.62} />
      </instancedMesh>
    </group>
  );
}

function Book({ gold }: { gold: boolean }) {
  const heart = useRef<Group>(null);
  const pages = useRef<Group>(null);
  const elapsed = useRef(0);
  const shapes = useMemo(() => {
    const heart = new Shape();
    heart.moveTo(0, -0.64);
    heart.bezierCurveTo(-0.23, -0.43, -0.72, -0.13, -0.72, 0.22);
    heart.bezierCurveTo(-0.72, 0.65, -0.23, 0.77, 0, 0.42);
    heart.bezierCurveTo(0.23, 0.77, 0.72, 0.65, 0.72, 0.22);
    heart.bezierCurveTo(0.72, -0.13, 0.23, -0.43, 0, -0.64);
    const leaf = new Shape();
    leaf.moveTo(0, 0);
    leaf.quadraticCurveTo(0.68, 0.55, 1.92, 0.24);
    leaf.lineTo(1.92, 0.32);
    leaf.quadraticCurveTo(0.68, 0.63, 0, 0.08);
    leaf.closePath();
    return { heart, leaf };
  }, []);
  useFrame((_, dt) => {
    const t = (elapsed.current += Math.min(0.05, dt));
    heart.current!.rotation.y = Math.sin(t * 1.2) * 0.4;
    heart.current!.position.y = 0.75 + 0.1 * Math.cos(t * 1.9);
    pages.current!.children.forEach((side, i) => {
      side.rotation.z = (i === 0 ? -1 : 1) * (0.1 + 0.07 * Math.sin(t * 1.65));
    });
  });
  const cover = gold ? "#b46d00" : "#048c91";
  return (
    <group rotation={[0.32, -0.27, 0.02]}>
      <group ref={heart}>
        <mesh position={[0, 0, -0.14]}>
          <extrudeGeometry
            args={[
              shapes.heart,
              {
                depth: 0.28,
                bevelThickness: 0.14,
                bevelSize: 0.13,
                bevelSegments: 7,
                curveSegments: 24,
              },
            ]}
          />
          <meshPhysicalMaterial
            color={gold ? "#ffc21c" : "#19d6b0"}
            metalness={0.12}
            roughness={0.23}
            clearcoat={0.52}
          />
        </mesh>
      </group>
      <group ref={pages} position={[0, -1.32, 0]}>
        {[-1, 1].map((side) => (
          <group key={side} scale={[side, 1, 1]}>
            <RoundedBox
              args={[2.08, 0.15, 2.35]}
              position={[1.01, 0.05, 0]}
              rotation={[0, 0, 0.07]}
              radius={0.07}
            >
              <meshStandardMaterial color={cover} roughness={0.32} />
            </RoundedBox>
            {[0, 1, 2, 3].map((i) => (
              <mesh key={i} position={[0.012, 0.14 + i * 0.085, -1.07]} rotation={[0, 0, i * 0.025]}>
                <extrudeGeometry
                  args={[
                    shapes.leaf,
                    { depth: 2.14, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 2 },
                  ]}
                />
                <meshStandardMaterial
                  color={i === 3 ? "#fcfcff" : gold ? "#ffe9bc" : "#d7efef"}
                  roughness={0.5}
                />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}

export default function CareerScenes({ gold, light }: { gold: boolean; light: boolean }) {
  const rim = gold ? "#ffc664" : "#bbcaff";
  return (
    <>
      <hemisphereLight
        color="#ffffff"
        groundColor={gold ? "#b87f2a" : "#8c80c6"}
        intensity={light ? 1.45 : 1.14}
      />
      <directionalLight position={[-3, 5, 3]} intensity={2.75} />
      <directionalLight position={[4, 1, -3]} color={rim} intensity={4.4} />
      <directionalLight position={[-4, -2, -2]} color={rim} intensity={1.9} />
      <Illustration name="marketplace">
        <ShoppingBag gold={gold} />
      </Illustration>
      <Illustration name="cricket">
        <CricketBall gold={gold} />
      </Illustration>
      <Illustration name="foundation">
        <Book gold={gold} />
      </Illustration>
    </>
  );
}
