"use client";

import { useEffect } from "react";

export function toggleBat() {
  const root = document.documentElement;
  root.toggleAttribute("data-bat");
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  document.querySelector(".bat-transition")?.animate(
    [
      { transform: "scale(.1)", opacity: 0 },
      { transform: "scale(1)", opacity: 1, offset: 0.22 },
      { transform: "scale(12)", opacity: 1, offset: 0.7 },
      { transform: "scale(20)", opacity: 0 },
    ],
    { duration: 950, easing: "cubic-bezier(.45,0,.55,1)" },
  );
}

export function ThemeTransition() {
  useEffect(() => {
    const code = [
      "arrowup",
      "arrowup",
      "arrowdown",
      "arrowdown",
      "arrowleft",
      "arrowright",
      "arrowleft",
      "arrowright",
      "b",
      "a",
    ];
    let i = 0;
    function check(e: KeyboardEvent) {
      if ((e.target as Element)?.closest("input,textarea,[contenteditable]") || e.repeat) return;
      const key = e.key.toLowerCase();
      i = key === code[i] ? i + 1 : key === code[0] ? 1 : 0;
      if (i === code.length) {
        i = 0;
        toggleBat();
      }
    }
    document.addEventListener("keydown", check);
    return () => document.removeEventListener("keydown", check);
  }, []);
  return <div className="bat-transition" aria-hidden />;
}
