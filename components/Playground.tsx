"use client";
import { useState } from "react";
import { useReducedMotion } from "./scene/preferences";
import { Pause, Play, RotateCcw } from "lucide-react";
import { SectionHeader } from "./ui/section-header";
import { Stage } from "./scene/Stage";

export const modules = [
  ["Frontend", "React, Next.js, React Native, Motion"],
  ["Backend", "Node.js, NestJS, Express, REST APIs"],
  ["Databases", "PostgreSQL, MongoDB, Prisma, Redis"],
  ["Real-time", "Socket.io, WebSockets, Redis"],
  ["AI", "LangChain, HuggingFace, GenAI"],
];

export default function Playground() {
  const reduce = useReducedMotion();
  const [paused, pause] = useState<boolean>();
  const [effect, change] = useState(0);
  const [selected, select] = useState(0);
  const [reset, setReset] = useState(0);
  const still = paused ?? !!reduce;
  return (
    <section className="wrap chapter" id="playground">
      <SectionHeader number="05" title="IVAR LAB" label="Engineering playground" />
      <div className="lab">
        <div className="lab-stage">
          <Stage piece={effect} lab={{ selected, select, paused: still, reset, effect }} />
        </div>
        <div className="lab-panel">
          <p className="mono">Select a module</p>
          <div>
            {modules.map(([name], i) => (
              <button key={name} aria-pressed={selected === i} onClick={() => select(i)}>
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h3>{modules[selected][0]}</h3>
            <p>{modules[selected][1]}</p>
          </div>
        </div>
        <div className="lab-controls">
          <div className="effects">
            {["Plasma", "Wireframe", "Particles", "Network"].map((mode, i) => (
              <button key={mode} aria-pressed={effect === i} onClick={() => change(i)}>
                {mode}
              </button>
            ))}
          </div>
          <button
            className="round"
            aria-label={still ? "Play animations" : "Pause animations"}
            onClick={() => pause(!still)}
          >
            {still ? <Play /> : <Pause />}
          </button>
          <button className="round" aria-label="Reset camera" onClick={() => setReset(reset + 1)}>
            <RotateCcw />
          </button>
        </div>
      </div>
    </section>
  );
}
