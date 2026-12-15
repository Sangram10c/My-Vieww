"use client";

import { RoundedBox } from "@react-three/drei/core/RoundedBox";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import { Color, Object3D, Shape, type Group, type InstancedMesh, type ShaderMaterial } from "three";

const vertex = `
  varying vec2 board;
  varying vec3 reflections;
  void main() {
    board = uv * 2. - 1.;
    vec4 p = modelViewMatrix * vec4(position, 1.);
    reflections = reflect(normalize(p.xyz),normalize(normalMatrix * normal));
    gl_Position = projectionMatrix * p;
  }
`;

// Fold the four edges onto one routing strip. The pulse follows each trace
// across the fan-out to its own contact, without a mesh per signal.
const fragment = `
  uniform float time;
  uniform vec3 tint, signalColor;
  varying vec2 board;
  void main(){
    vec2 p = abs(board);
    float y = max(p.x,p.y);
    float x = min(p.x,p.y);
    float track = x / (.65 + clamp(y-.57,0.,.37)*.84) * 12.;
    float id = floor(track);
    float phase = fract(id*.618 + step(p.x,p.y)*.3);
    float mask = 1.-smoothstep(.045,.045 + .7*fwidth(track),abs(fract(track)-.5));
    float pulse = pow(max(0.,cos(y*9.-time*3.8+phase*6.28)),10.);
    vec2 pad = vec2(fract(track)-.5,(y-.935)*7.);
    float pin = 1.-smoothstep(.23,.28,max(abs(pad.x),abs(pad.y)));
    float boardGlow = 1.-smoothstep(.46,.94,y);
    vec3 col = vec3(.014,.012,.041) + tint*(.04+.15*boardGlow);
    col += mask * (tint*.63 + signalColor*2.4*pulse);
    col += pin * mix(signalColor,vec3(1.),.6)*.72;
    col += vec3(.33) * step(.985,y);
    gl_FragColor = vec4(col,1.);
    #include <colorspace_fragment>
  }
`;

const glass = `
  uniform vec3 tint, signalColor;
  varying vec2 board;
  varying vec3 reflections;
  void main() {
    vec2 p = abs(board);
    float rim = max(p.x,p.y);
    float x = dot(board,vec2(.6,.33)) + reflections.x*1.3;
    float softbox = exp(-pow(abs(x-.4)*2.9,2.));
    float etch = 1.-smoothstep(.002,.014,abs(rim-.91));
    float lights = step(.79,board.y)*step(board.y,.825)*step(board.x,-.48)
                  *step(-.81,board.x)*step(.27,fract(board.x*12.));
    vec3 c = vec3(.012,.01,.036) + tint*(.04+softbox*.26);
    c += .13*softbox*softbox + etch*tint*.58 + lights*signalColor;
    c += .11*signalColor*smoothstep(.55,.98,rim);
    gl_FragColor = vec4(c,1.);
    #include <colorspace_fragment>
  }
`;

const pinsPerSide = 24;
function Contacts() {
  const pins = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const dummy = new Object3D();
    for (let side = 0; side < 4; side++) {
      for (let i = 0; i < pinsPerSide; i++) {
        const a = (side * Math.PI) / 2;
        const x = (i - (pinsPerSide - 1) / 2) * 0.183;
        dummy.rotation.z = a;
        dummy.position.set(
          x * Math.cos(a) - 2.39 * Math.sin(a),
          x * Math.sin(a) + 2.39 * Math.cos(a),
          0,
        );
        dummy.updateMatrix();
        pins.current!.setMatrixAt(side * pinsPerSide + i, dummy.matrix);
      }
    }
    pins.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={pins} args={[undefined, undefined, 4 * pinsPerSide]}>
      <boxGeometry args={[0.105, 0.49, 0.15]} />
      <meshStandardMaterial color="#f6d6ac" metalness={0.53} roughness={0.22} />
    </instancedMesh>
  );
}

function Emblem() {
  const logo = useMemo(
    () =>
      [
        [
          [0, 1],
          [9.7, 1],
          [20.8, 32.5],
          [11.1, 32.5],
        ],
        [
          [14.8, 1],
          [24.5, 1],
          [27.6, 10.1],
          [22.8, 23.9],
        ],
        [
          [35, 1],
          [45.5, 1],
          [34.2, 32.5],
          [24, 32.5],
        ],
      ].map((points) => {
        const shape = new Shape();
        points.forEach(([x, y], i) =>
          shape[i === 0 ? "moveTo" : "lineTo"]((x - 22.75) * 0.038, (16.75 - y) * 0.038),
        );
        shape.closePath();
        return shape;
      }),
    [],
  );
  return (
    <mesh position-z={0.275}>
      <extrudeGeometry
        args={[logo, { depth: 0.04, bevelSegments: 3, bevelThickness: 0.018, bevelSize: 0.015 }]}
      />
      <meshStandardMaterial
        color="#ffffff"
        emissive="#dfdcff"
        emissiveIntensity={0.58}
        roughness={0.25}
        metalness={0.42}
      />
    </mesh>
  );
}

export default function Processor({ gold, light }: { gold: boolean; light: boolean }) {
  const lid = useRef<Group>(null);
  const base = useRef<Group>(null);
  const circuit = useRef<ShaderMaterial>(null);
  const accent = gold ? "#ffb321" : "#955bff";
  const signal = gold ? "#ffefab" : "#78e3ff";
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      tint: { value: new Color(accent) },
      signalColor: { value: new Color(signal) },
    }),
    [accent, signal],
  );
  useFrame((_, dt) => {
    const t = (circuit.current!.uniforms.time.value += Math.min(0.05, dt));
    const open = 0.5 - 0.5 * Math.cos(t * 1.23);
    lid.current!.position.z = 0.45 + open * 0.72;
    base.current!.position.z = -0.56 - open * 0.43;
  });
  return (
    <>
      <hemisphereLight intensity={light ? 1.65 : 1.3} color="#fff" groundColor={accent} />
      <directionalLight position={[-3, 5, 4]} intensity={3.5} />
      <directionalLight position={[4, -2, -1]} color={signal} intensity={4} />
      <directionalLight position={[1, -4, 2]} color={accent} intensity={4} />
      <group rotation={[-0.73, 0.18, -0.86]}>
        <group ref={base}>
          <RoundedBox args={[5, 5, 0.34]} radius={0.15} smoothness={3}>
            <meshStandardMaterial color="#788099" metalness={0.64} roughness={0.24} />
          </RoundedBox>
          <RoundedBox args={[4.86, 4.86, 0.12]} position-z={0.18} radius={0.055} smoothness={2}>
            <meshBasicMaterial color={accent} />
          </RoundedBox>
          <RoundedBox args={[4.83, 4.83, 0.075]} position-z={0.23} radius={0.035} smoothness={2}>
            <meshStandardMaterial color="#322d4a" metalness={0.54} roughness={0.24} />
          </RoundedBox>
          <RoundedBox args={[4.76, 4.76, 0.17]} position-z={-0.17} radius={0.08} smoothness={2}>
            <meshStandardMaterial color="#242338" metalness={0.35} />
          </RoundedBox>
        </group>
        <Contacts />
        <RoundedBox args={[4.85, 4.85, 0.39]} radius={0.155} smoothness={3}>
          <meshStandardMaterial color="#34314b" metalness={0.35} roughness={0.26} />
        </RoundedBox>
        <mesh position-z={0.2}>
          <planeGeometry args={[4.55, 4.55]} />
          <shaderMaterial
            ref={circuit}
            uniforms={uniforms}
            vertexShader={vertex}
            fragmentShader={fragment}
          />
        </mesh>
        <group ref={lid}>
          <RoundedBox args={[2.91, 2.91, 0.24]} radius={0.11} smoothness={3}>
            <meshStandardMaterial color="#c4b8e2" metalness={0.7} roughness={0.18} />
          </RoundedBox>
          <RoundedBox args={[2.8, 2.8, 0.13]} position-z={0.1} radius={0.06} smoothness={2}>
            <meshBasicMaterial color={signal} />
          </RoundedBox>
          <RoundedBox args={[2.74, 2.74, 0.17]} position-z={0.19} radius={0.08} smoothness={3}>
            <meshPhysicalMaterial color={gold ? "#332513" : "#211b48"} clearcoat={1} roughness={0.21} />
          </RoundedBox>
          <mesh position-z={0.277}>
            <planeGeometry args={[2.59, 2.59]} />
            <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={glass} />
          </mesh>
          <Emblem />
        </group>
      </group>
    </>
  );
}
