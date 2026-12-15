"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { supportsWebGL, useReducedMotion } from "./preferences";

const Renderer = dynamic(() => import("./Renderer"), { ssr: false });

export type StageProps = {
  piece?: number;
  timeline?: boolean;
  lab?: {
    selected: number;
    select: (index: number) => void;
    paused: boolean;
    reset: number;
    effect: number;
  };
};

class SafeScene extends Component<{ children: ReactNode; fallback: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function Stage({ piece = 0, lab, timeline }: StageProps) {
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();
  const interactive = Boolean(lab) || !reduced;
  useEffect(() => {
    const el = root.current!;
    const preloader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && interactive && !supportsWebGL()) setFailed(true);
        setNear(entry.isIntersecting);
        if (!entry.isIntersecting) setReady(false);
      },
      { rootMargin: "380px" },
    );
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      setVisible(inView.size > 0);
    });
    preloader.observe(el);
    if (timeline)
      el.parentElement?.querySelectorAll(".role-art").forEach((art) => observer.observe(art));
    else observer.observe(el);
    return () => {
      observer.disconnect();
      preloader.disconnect();
    };
  }, [interactive, timeline]);
  const live = near && !failed && interactive;
  const fallback = timeline ? null : (
    <div className="static-art" style={{ backgroundImage: "url(/sculpture-" + piece + ".webp)" }} />
  );
  return (
    <div
      ref={root}
      className="stage"
      data-static={failed}
      data-live={!!live && ready}
      data-cursor={!timeline && live && ready ? "Drag" : undefined}
      aria-hidden={timeline}
      inert={timeline}
      role={timeline ? undefined : "img"}
      aria-label={
        timeline
          ? undefined
          : lab
            ? "Interactive engineering core"
            : piece === 3
              ? "Layered IVAR processor"
              : "Reflective metal sculpture"
      }
    >
      {(!ready || !live) && fallback}
      {live && (
        <SafeScene fallback={ready ? fallback : null}>
          <Renderer
            piece={piece}
            lab={lab}
            timeline={timeline}
            visible={visible}
            setReady={setReady}
            setFailed={setFailed}
          />
        </SafeScene>
      )}
    </div>
  );
}
