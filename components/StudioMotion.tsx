"use client";

import { useLayoutEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ThemeTransition } from "./ThemeTransition";
import { createEyes, eyesDuration } from "./scene/asciiEyes";

function finePointer() {
  const cursor = document.querySelector<HTMLElement>(".follower")!;
  const ambient = document.querySelector<HTMLElement>(".ambient")!;
  const x = gsap.quickTo(cursor, "x", { duration: 0.29, ease: "power3" });
  const y = gsap.quickTo(cursor, "y", { duration: 0.29, ease: "power3" });
  const starsX = gsap.quickTo(".ambient svg", "x", { duration: 1 });
  const nearX = gsap.quickTo(".near-stars", "x", { duration: 0.7 });
  const nearY = gsap.quickTo(".near-stars", "y", { duration: 0.7 });
  let hover: HTMLElement | null = null;
  function clear() {
    cursor.style.opacity = "0";
    resetTilt();
    hover = null;
  }
  function resetTilt() {
    for (const prop of ["--x", "--y", "--rx", "--ry"]) hover?.style.removeProperty(prop);
  }
  function move(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const target = e.target as Element;
    if (target.closest("input,textarea,[contenteditable],.console,.inquiry")) {
      clear();
      return;
    }
    x(e.clientX);
    y(e.clientY);
    const label = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor || "";
    cursor.style.opacity = "1";
    if (label !== cursor.textContent) cursor.textContent = label;
    cursor.classList.toggle("over", !!target.closest("button,a"));
    ambient.style.setProperty("--mx", e.clientX + "px");
    ambient.style.setProperty("--my", e.clientY + "px");
    starsX((e.clientX / innerWidth - 0.5) * 32);
    nearX((e.clientX / innerWidth - 0.5) * 44);
    nearY((e.clientY / innerHeight - 0.5) * 52);
    const card = target.closest<HTMLElement>("[data-tilt]");
    if (hover !== card) {
      resetTilt();
      hover = card;
    }
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const u = (e.clientX - rect.left) / rect.width,
      v = (e.clientY - rect.top) / rect.height;
    card.style.setProperty("--x", u * 100 + "%");
    card.style.setProperty("--y", v * 100 + "%");
    card.style.setProperty("--rx", (0.5 - v) * 7 + "deg");
    card.style.setProperty("--ry", (u - 0.5) * 7 + "deg");
  }
  document.addEventListener("pointermove", move);
  window.addEventListener("blur", clear);
  window.addEventListener("scroll", clear, { passive: true });
  document.documentElement.addEventListener("pointerleave", clear);
  const lenis = new Lenis({
    lerp: 0.105,
    autoRaf: false,
    prevent: (el) => el.classList.contains("menu-open"),
  });
  function follow(e: MouseEvent) {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    const el = document.getElementById(link.hash.slice(1));
    if (!el) return;
    e.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    const offset = el.classList.contains("chapter")
      ? parseFloat(getComputedStyle(el).paddingTop) - 104
      : -72;
    lenis.scrollTo(el, {
      offset,
      duration: 1.15,
      onComplete: () => {
        el.tabIndex = -1;
        el.focus({ preventScroll: true });
      },
    });
  }
  document.addEventListener("click", follow);
  lenis.on("scroll", ScrollTrigger.update);
  const frame = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(frame);
  return () => {
    gsap.ticker.remove(frame);
    lenis.destroy();
    document.removeEventListener("click", follow);
    document.removeEventListener("pointermove", move);
    window.removeEventListener("blur", clear);
    window.removeEventListener("scroll", clear);
    document.documentElement.removeEventListener("pointerleave", clear);
    clear();
  };
}

function intro() {
  const root = document.documentElement;
  if (!root.hasAttribute("data-entering")) return;
  const overlay = document.querySelector<HTMLElement>(".intro")!;
  const eyes = overlay.querySelector("canvas")!;
  if (location.hash || window.scrollY) {
    root.removeAttribute("data-entering");
    return;
  }
  let draw = createEyes(eyes);
  if (!draw) {
    root.removeAttribute("data-entering");
    return;
  }
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: "power3.out" },
    onStart: () => {
      root.dataset.entering = "playing";
    },
    onComplete: finish,
  });
  function skip() {
    draw = undefined;
    tl.progress(1);
  }
  function key(e: KeyboardEvent) {
    if (e.key === "Escape" || e.key === "Tab") skip();
  }
  function cleanup() {
    draw = undefined;
    overlay.removeEventListener("click", skip);
    document.removeEventListener("keydown", key);
    window.removeEventListener("scroll", skip);
    if (root.dataset.entering === "playing") root.removeAttribute("data-entering");
    eyes.width = eyes.height = 0;
  }
  function finish() {
    cleanup();
    root.removeAttribute("data-entering");
    try {
      sessionStorage.setItem("ivar.entered", "1");
    } catch {}
  }
  overlay.addEventListener("click", skip);
  document.addEventListener("keydown", key);
  window.addEventListener("scroll", skip, { passive: true });
  tl.to({}, { duration: eyesDuration, onUpdate: () => draw?.(tl.time()) }, 0)
    .from(eyes, { opacity: 0, duration: 0.35 }, 0)
    .to(".intro i", { scaleX: 1, duration: eyesDuration, ease: "none" }, 0)
    .addLabel("reveal", eyesDuration)
    .to(overlay, { clipPath: "inset(50% 0 50% 0)", duration: 0.62, ease: "power3.inOut" }, "reveal")
    .to(eyes, { opacity: 0, duration: 0.4, ease: "power2.in" }, "reveal")
    .from(
      ".name-line > span",
      { yPercent: 107, opacity: 0.35, stagger: 0.013, duration: 0.48 },
      "reveal+=0.12",
    )
    .from(
      ".hero-art",
      { xPercent: 6, opacity: 0, duration: 0.65, clearProps: "transform" },
      "reveal+=0.1",
    )
    .from(".topbar .wrap", { y: -22, opacity: 0, duration: 0.43 }, "reveal+=0.19")
    .from(".hero-support", { opacity: 0, y: 12, duration: 0.37, stagger: 0.03 }, "reveal+=0.24")
    .set(overlay, { visibility: "hidden" }, "reveal+=0.62");

  tl.timeScale(0.85).play();
  return cleanup;
}

function choreography() {
  const cleanupIntro = intro();
  const hero = gsap.timeline({
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  hero
    .to(".hero h1", { scale: 0.9, yPercent: 26, ease: "none" }, 0)
    .to(".hero-support", { opacity: 0, y: -40, ease: "none", duration: 0.35 }, 0)
    .to(".orbit", { rotation: 15, scale: 1.1, ease: "none" }, 0);
  gsap.to(".ambient svg", {
    yPercent: -6,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: true },
  });
  ScrollTrigger.create({ trigger: ".terminal", start: "top 80%", toggleClass: "typing", once: true });
  gsap.utils.toArray<HTMLElement>("[data-motion], .hero, .echo").forEach((trigger) => {
    ScrollTrigger.create({ trigger, start: "top bottom", end: "bottom top", toggleClass: "in-view" });
  });
  gsap.utils.toArray<HTMLElement>(".chapter").forEach((section) => {
    const show = () => document.querySelector(".ambient")?.setAttribute("data-section", section.id);
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "bottom center",
      onEnter: show,
      onEnterBack: show,
    });
  });
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((section) => {
    // A deep link can start below several chapters. Leave those chapters
    // visible instead of scheduling their entrance during the initial refresh.
    if (section.getBoundingClientRect().bottom <= 0) return;
    const words = section.querySelectorAll(".reveal > span");
    const items = section.querySelectorAll("[data-rise]");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: section, start: "top 93%" },
      defaults: { ease: "power3.out" },
    });
    if (words.length) tl.from(words, { yPercent: 112, rotation: 3, duration: 0.78, stagger: 0.065 }, 0);
    if (items.length) tl.from(items, { y: 32, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.05);
  });
  gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
    if (el.getBoundingClientRect().bottom <= 0) return;
    const counter = { v: 0 };
    const val = Number(el.dataset.count);
    gsap.to(counter, {
      v: val,
      duration: 1.35,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = counter.v.toFixed(val % 1 ? 1 : 0);
      },
      scrollTrigger: { trigger: el, start: "top 95%", once: true },
    });
  });
  gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
    gsap.from(el, {
      clipPath: "inset(14% 5% 14% 5% round 60px)",
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 95%", end: "top 42%", scrub: 0.4 },
    });
    const media = el.querySelector(".parallax");
    if (media)
      gsap.fromTo(
        media,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.3 },
        },
      );
  });
  const timeline = document.querySelector(".timeline");
  if (timeline)
    gsap.from(".timeline-progress", {
      scaleY: 0,
      transformOrigin: "top",
      ease: "none",
      scrollTrigger: { trigger: timeline, start: "top 65%", end: "bottom 65%", scrub: 0.3 },
    });
  gsap.utils.toArray(".timeline article").forEach((item) => {
    ScrollTrigger.create({
      trigger: item as Element,
      start: "top 66%",
      end: "bottom 30%",
      toggleClass: "lit",
    });
  });
  return cleanupIntro;
}

export default function StudioMotion() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      const progress = gsap.quickSetter(".progress", "scaleX");
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => progress(self.progress) });
      media.add("(prefers-reduced-motion:no-preference)", choreography);
      media.add(
        "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
        finePointer,
      );
      media.add(
        "(min-width: 961px) and (min-height: 740px) and (max-aspect-ratio: 2/1) and (prefers-reduced-motion:no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>(".work-card");
          cards.slice(0, -1).forEach((card, i) => {
            gsap.to(card, {
              scale: 0.945,
              "--shade": 0.45,
              transformOrigin: "center top",
              ease: "none",
              scrollTrigger: { trigger: cards[i + 1], start: "top 96%", end: "top 13%", scrub: true },
            });
          });
        },
      );
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      media.revert();
      context.revert();
    };
  }, []);
  return (
    <>
      <div className="ambient" aria-hidden>
        <svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 194 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 991) % 1400}
              cy={(i * i * 79 + i * 319) % 911}
              r={i % 7 === 0 ? 1 : 0.65}
              fill="currentColor"
              opacity={0.21 + (i % 9) * 0.08}
            />
          ))}
          <g className="near-stars">
            {Array.from({ length: 24 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 753) % 1400}
                cy={(i * i * 37 + i * 239) % 911}
                r={i % 2 === 0 ? 1.65 : 1.15}
                fill="currentColor"
                opacity={0.29 + (i % 9) * 0.07}
              />
            ))}
          </g>
        </svg>
      </div>
      <div className="grain" aria-hidden />
      <div className="follower" aria-hidden />
      <div className="intro">
        <canvas aria-hidden />
        <div aria-hidden>
          <b>IVAR</b>
          <i />
        </div>
        <button type="button" aria-label="Skip intro" className="mono">
          Skip ↗
        </button>
      </div>
      <ThemeTransition />
    </>
  );
}
