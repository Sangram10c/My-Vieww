"use client";

import { ArrowUp } from "lucide-react";
import { SocialLinks } from "./SocialLinks";
import Wordmark from "./Wordmark";
import { toggleBat } from "./ThemeTransition";
import { Magnetic } from "./ui/Magnetic";

export function Footer() {
  return (
    <footer className="wrap">
      <Wordmark />
      <small>© {new Date().getFullYear()} Sangram Chougule</small>
      <button className="signal" onClick={toggleBat} aria-label="Toggle Batman mode" />
      <SocialLinks />
      <Magnetic href="#top" className="text-link">
        Back to top <ArrowUp />
      </Magnetic>
    </footer>
  );
}
