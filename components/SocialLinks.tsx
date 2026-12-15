"use client";
import { useState } from "react";
import { Github, Instagram, Linkedin, Mail, Check, Copy } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Magnetic } from "./ui/Magnetic";

export function CopyEmail({ icon = false }: { icon?: boolean }) {
  const [copied, setCopied] = useState(false);
  const Icon = copied ? Check : icon ? Mail : Copy;
  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy email", SITE.email);
    }
  }
  return (
    <button onClick={copy} className="copy" title="Copy email" aria-label="Copy email">
      <Icon size={18} />
      <small role="status">{copied && "Copied!"}</small>
    </button>
  );
}

export function SocialLinks() {
  return (
    <div className="socials">
      {(
        [
          [Github, "GitHub", SITE.github],
          [Linkedin, "LinkedIn", SITE.linkedin],
          [Instagram, "Instagram", SITE.instagram],
        ] as const
      ).map(([Icon, name, url]) => (
        <Magnetic key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>
          <Icon />
        </Magnetic>
      ))}
      <CopyEmail icon />
    </div>
  );
}
