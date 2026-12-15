"use client";

import { Sun, Moon, X } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { toggleBat } from "../ThemeTransition";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  function change(e: React.MouseEvent<HTMLButtonElement>) {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const update = () => flushSync(() => setTheme(resolvedTheme === "light" ? "dark" : "light"));
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion:reduce)").matches)
      return update();
    const x = left + width / 2,
      y = top + height / 2;
    const size = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(update);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [0, size].map((r) => `circle(${r}px at ${x}px ${y}px)`),
          },
          {
            duration: 650,
            easing: "cubic-bezier(.65,0,.2,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  }
  return (
    <>
      <button className="round normal-only" onClick={change} aria-label="Toggle light and dark theme">
        <span className="hidden dark:block">
          <Sun />
        </span>
        <span className="dark:hidden">
          <Moon />
        </span>
      </button>
      <button className="bat-only exit-mode" onClick={toggleBat}>
        <X size={15} /> Exit Batman
      </button>
    </>
  );
}
