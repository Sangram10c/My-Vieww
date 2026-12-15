"use client";

import { motion, useSpring } from "motion/react";
import type { ComponentProps, PointerEvent } from "react";

export function Magnetic({ children, className = "", ...props }: ComponentProps<"a">) {
  const x = useSpring(0, { stiffness: 320, damping: 21 });
  const y = useSpring(0, { stiffness: 320, damping: 21 });
  function move(e: PointerEvent<HTMLAnchorElement>) {
    if (
      e.pointerType !== "mouse" ||
      !matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches
    )
      return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.12);
    y.set((e.clientY - box.top - box.height / 2) * 0.22);
  }
  return (
    <a
      {...props}
      className={"magnet " + className}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.span className="magnet-inner" style={{ x, y }}>
        {children}
      </motion.span>
    </a>
  );
}

export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span data-copy={children}>{children}</span>
    </span>
  );
}
