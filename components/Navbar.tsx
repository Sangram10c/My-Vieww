"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "./scene/preferences";
import ThemeToggle from "./ui/theme-toggle";
import { Magnetic, Roll } from "./ui/Magnetic";
import Wordmark from "./Wordmark";

const links = [
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Tech stack"],
  ["about", "About"],
  ["playground", "Playground"],
  ["contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const targets = links.map(([id]) => document.getElementById(id)).filter((t) => t !== null);
    function update() {
      header.current?.classList.toggle("scrolled", window.scrollY > 20);
      const last = targets.filter((t) => t.getBoundingClientRect().top <= innerHeight * 0.4).pop();
      setActive(
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4
          ? "contact"
          : last?.id || "",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 901px)");
    const close = () => setOpen(false);
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    document.body.classList.add("menu-open");
    const rest = document.querySelectorAll<HTMLElement>("main,footer");
    rest.forEach((el) => (el.inert = true));
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", escape);
    return () => {
      rest.forEach((el) => (el.inert = false));
      document.body.classList.remove("menu-open");
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header
      className="topbar"
      ref={header}
      data-open={open}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="wrap flex items-center justify-between relative">
        <Wordmark />
        <nav className="main-links" aria-label="Main navigation">
          {links.slice(0, -1).map(([id, name]) => (
            <Magnetic key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
              <Roll>{name}</Roll>
              {id === "playground" && (
                <span className="spark" aria-hidden>
                  ✦
                </span>
              )}
            </Magnetic>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Magnetic
            className="pill nav-contact"
            href="#contact"
            aria-current={active === "contact" ? "location" : undefined}
          >
            <Roll>Contact</Roll>
            <ArrowUpRight />
          </Magnetic>
          <button
            className="menu-button round"
            aria-label={open ? "Close menu" : "Open menu"}
            ref={toggle}
            aria-controls="mobile-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            key="menu"
            id="mobile-nav"
            aria-label="Mobile navigation"
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {links.map(([id, name], i) => (
              <a key={id} href={"#" + id}>
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: reduce ? 0 : 0.5,
                    delay: reduce ? 0 : 0.1 + i * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <small className="mono">0{i + 1}</small>
                  {name}
                </motion.span>
              </a>
            ))}
            <div className="kicker">IVAR — Beyond the Code</div>
          </motion.nav>
        )}
      </AnimatePresence>
      <div className="progress" aria-hidden />
    </header>
  );
}
