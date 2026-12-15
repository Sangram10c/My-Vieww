"use client";

import { useEffect, useSyncExternalStore } from "react";

function subscribeToBat(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-bat"] });
  return () => observer.disconnect();
}

export function BatmanToggle() {
  const active = useSyncExternalStore(
    subscribeToBat,
    () => document.documentElement.hasAttribute("data-bat"),
    () => false,
  );
  return (
    <button
      type="button"
      className="bat-toggle"
      role="switch"
      aria-label="Batman mode"
      aria-checked={active}
      title={active ? "Exit Batman mode" : "Switch to Batman mode"}
      onClick={toggleBat}
    >
      <span className="bat-toggle-face" aria-hidden>
        <i />
        <span>Batman</span>
        <b />
      </span>
    </button>
  );
}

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
