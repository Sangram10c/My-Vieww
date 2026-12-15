"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, Download, MapPin } from "lucide-react";
import { SITE } from "@/lib/constants";
import { BatmanToggle } from "./ThemeTransition";
import { SocialLinks } from "./SocialLinks";
import { Magnetic, Roll } from "./ui/Magnetic";
import { Stage } from "./scene/Stage";

const pieces = [
  { name: "Logic Core", id: 3 },
  { name: "Liquid Knot", id: 0 },
  { name: "Phase Shift", id: 1 },
  { name: "Orbit Fold", id: 2 },
];

function Orbit() {
  return (
    <svg className="orbit" viewBox="0 0 800 800" fill="none" aria-hidden>
      <g transform="rotate(-29 400 400)" stroke="currentColor">
        <ellipse cx="400" cy="400" rx="399" ry="204" strokeWidth=".8" opacity=".42" />
        <ellipse className="orbit-signal" cx="400" cy="400" rx="399" ry="204" pathLength="1000" />
        <ellipse
          cx="400"
          cy="400"
          rx="377"
          ry="195"
          strokeWidth=".8"
          opacity=".4"
          strokeDasharray="1 7"
        />
        {[
          [6, 367],
          [775, 330],
          [79, 521],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3" className="satellite" fill="currentColor" />
        ))}
      </g>
      <circle cx="400" cy="400" r="343" stroke="currentColor" opacity=".15" strokeDasharray="1 8" />
      <path
        d="M173 124h12m-6 -6v12M660 622h14m-7 -7v14M565 68h8m-4 -4v8M264 714h9m-4 -4v8"
        stroke="currentColor"
      />
    </svg>
  );
}

export default function Hero() {
  const [piece, setPiece] = useState(0);
  return (
    <section className="hero" aria-label="Introduction">
      <div className="wrap hero-body">
        <div className="hero-copy">
          <div className="identity mono hero-support">
            <a href="#about" className="avatar" aria-label="About Sangram">
              <Image
                src="/Me.png"
                alt="Sangram Chougule"
                width={106}
                height={159}
                className="normal-only"
                preload
              />
              <Image src="/batman1.png" alt="" width={58} height={58} className="bat-only" />
            </a>
            <span className="status">Open to work</span>
            <span className="place">
              <MapPin size={14} />
              {SITE.location}
            </span>
            <BatmanToggle />
          </div>
          <h1 aria-label={SITE.name}>
            {SITE.name
              .toUpperCase()
              .split(" ")
              .map((part, i) => (
                <span key={part} className="name-line" aria-hidden>
                  {part.split("").map((letter, j) => (
                    <span key={j}>{letter}</span>
                  ))}
                  {i === 1 && <span className="period">.</span>}
                </span>
              ))}
          </h1>
          <div className="hero-support">
            <p className="kicker role">Full Stack Software Developer</p>
            <p className="tagline normal-only">Designing experiences. Engineering systems.</p>
            <p className="tagline bat-only">Developer by day. Debugger by night.</p>
            <div className="hero-actions">
              <Magnetic href="#projects" className="pill primary">
                <Roll>Explore Work</Roll>
                <ArrowDownRight />
              </Magnetic>
              <Magnetic href={SITE.resume} className="pill" download aria-label="Download resume">
                <Roll>Resume</Roll>
                <Download />
              </Magnetic>
            </div>
          </div>
        </div>
        <div className="hero-art">
          <Orbit />
          <Stage piece={pieces[piece].id} />
        </div>
        <div className="hero-bottom hero-support">
          <SocialLinks />
          <a className="explore mono" href="#overview">
            <ArrowDown size={16} />
            Scroll to explore
          </a>
          <div className="art-selector" aria-label="Sculpture controls">
            <span className="mono" aria-live="polite">
              <b>0{piece + 1}</b>
              <i />
              {pieces[piece].name}
            </span>
            <button
              className="round"
              onClick={() => setPiece((piece + pieces.length - 1) % pieces.length)}
              aria-label="Previous sculpture"
            >
              <ArrowLeft />
            </button>
            <button
              className="round"
              onClick={() => setPiece((piece + 1) % pieces.length)}
              aria-label="Next sculpture"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
