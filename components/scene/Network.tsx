"use client";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import { Color, Matrix4, type InstancedMesh, type Group, type ShaderMaterial } from "three";

// Each line spans one network layer. Interpolating the layer attribute
// lets one wave of signals travel across the entire network in a single draw.
const vertex = `
  attribute float layer;
  varying float depth;
  void main() {
    depth = layer;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;
const fragment = `
  uniform float phase;
  uniform vec3 tint,ice;
  varying float depth;
  void main() {
    float delta = fract((depth - phase) * .25 + .5) - .5;
    float pulse = exp(-delta*delta*1100.);
    gl_FragColor = vec4(mix(tint,ice*1.6,pulse), .32+.67*pulse);
    #include <colorspace_fragment>
  }
`;

function graph() {
  const layers = [4, 8, 8, 4].map((count, i) =>
    Array.from({ length: count }, (_, j) => {
      const theta = (j / count) * Math.PI * 2 + i * 0.33;
      const radius = count === 4 ? 0.66 : 1.26;
      return [(i - 1.5) * 0.99, radius * Math.cos(theta), radius * Math.sin(theta)];
    }),
  );
  const edges: number[] = [],
    indices: number[] = [];
  layers.slice(1).forEach((nodes, i) => {
    layers[i].forEach((from, j) =>
      nodes.forEach((to, k) => {
        if ((j + k) % 3 === 2) return;
        edges.push(...from, ...to);
        indices.push(i, i + 1);
      }),
    );
  });
  return {
    points: layers.flat(),
    lines: new Float32Array(edges),
    depth: new Float32Array(indices),
  };
}

export function Network({ paused, tint, ice }: { paused: boolean; tint: string; ice: string }) {
  const root = useRef<Group>(null);
  const signal = useRef<ShaderMaterial>(null);
  const nodes = useRef<InstancedMesh>(null);
  const { points, lines, depth } = useMemo(() => graph(), []);
  useLayoutEffect(() => {
    const matrix = new Matrix4();
    points.forEach(([x, y, z], i) => nodes.current!.setMatrixAt(i, matrix.makeTranslation(x, y, z)));
    nodes.current!.instanceMatrix.needsUpdate = true;
  }, [points]);
  const uniforms = useMemo(
    () => ({ phase: { value: 0 }, tint: { value: new Color(tint) }, ice: { value: new Color(ice) } }),
    [ice, tint],
  );
  const time = useRef(0);
  useFrame((_, dt) => {
    if (!paused) time.current += Math.min(0.05, dt);
    const t = time.current;
    root.current!.rotation.set(t * 0.28, 0.38 * Math.sin(t * 0.51), -0.21);
    signal.current!.uniforms.phase.value = (t * 1.4 + 0.7) % 4;
  });
  return (
    <group ref={root}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
          <bufferAttribute attach="attributes-layer" args={[depth, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={signal}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </lineSegments>
      <instancedMesh ref={nodes} args={[undefined, undefined, points.length]}>
        <sphereGeometry args={[0.078, 12, 8]} />
        <meshStandardMaterial color={ice} emissive={ice} emissiveIntensity={0.92} roughness={0.28} />
      </instancedMesh>
    </group>
  );
}
