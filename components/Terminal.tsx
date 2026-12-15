"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { CornerDownLeft, Terminal as Prompt } from "lucide-react";
import { SITE } from "@/lib/constants";
import { projects, experiences } from "@/lib/portfolio";
import { skills } from "@/utils/skills";
import { toggleBat } from "./ThemeTransition";

const commands = [
  "help",
  "whoami",
  "about",
  "skills",
  "experience",
  "projects",
  "contact",
  "github",
  "linkedin",
  "resume",
  "clear",
  "batman",
];

function response(cmd: string): ReactNode {
  switch (cmd) {
    case "help":
      return commands.join("   ");
    case "whoami":
      return SITE.name + " / Full Stack " + SITE.title + " / " + SITE.location;
    case "about":
      return "I build scalable web and mobile applications, from real-time systems to marketplaces. Away from the keyboard, I enjoy bike riding and gaming.";
    case "skills":
      return skills.map((item) => item.name).join(", ");
    case "experience":
      return experiences.map((e) => [e.date, e.company, e.role].join(" · ")).join("\n");
    case "projects":
      return projects.map((p) => (
        <a key={p.title} href={p.liveLink} target="_blank" rel="noreferrer">
          {p.title} ↗{"\n"}
        </a>
      ));
    case "contact":
      return (
        <>
          <a href={"mailto:" + SITE.email}>{SITE.email}</a>
          {"  /  "}
          <a href={"tel:" + SITE.phone.replaceAll(" ", "")}>{SITE.phone}</a>
        </>
      );
    case "github":
    case "linkedin":
    case "resume":
      return (
        <a href={SITE[cmd]} target="_blank" rel="noreferrer">
          {SITE[cmd]} ↗
        </a>
      );
    case "batman": {
      toggleBat();
      return document.documentElement.hasAttribute("data-bat")
        ? "Developer by day. Debugger by night."
        : "Back to the daylight.";
    }
    default:
      return "Command not found. Type help for available commands.";
  }
}

export default function Terminal() {
  const [entries, setEntries] = useState<{ cmd: string; output: ReactNode }[]>([]);
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);
  const history = useRef<string[]>([]);
  const index = useRef(0);
  const scroll = useRef<HTMLDivElement>(null);
  const prompt = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const el = scroll.current!;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth",
    });
  }, [entries]);
  function run(value: string) {
    const cmd = value.trim().toLowerCase();
    if (!cmd) return;
    setStarted(true);
    history.current.push(cmd);
    index.current = history.current.length;
    if (cmd === "clear") setEntries([]);
    else setEntries([...entries, { cmd, output: response(cmd) }]);
    setInput("");
    prompt.current?.focus({ preventScroll: true });
  }
  return (
    <section className="wrap terminal" aria-label="Developer terminal">
      <div>
        <p className="kicker">Developer terminal</p>
        <h2>
          Ask IVAR<span>_</span>
        </h2>
        <p>Type a command or try one below.</p>
        <div className="flex flex-wrap gap-2 mt-6">
          {["help", "whoami", "projects", "contact"].map((cmd) => (
            <button key={cmd} onClick={() => run(cmd)}>
              {cmd}
            </button>
          ))}
        </div>
      </div>
      <div className="console">
        <div className="flex items-center gap-3">
          <Prompt size={16} />
          sangram@ivar ~
          <button className="ml-auto" onClick={() => run("clear")}>
            Clear
          </button>
        </div>
        <div ref={scroll} data-lenis-prevent>
          {!started && <p className="typed">Type help to see available commands.</p>}
          <div role="log" aria-live="polite">
            {entries.map(({ cmd, output }, i) => (
              <div className="output" key={i}>
                <b>❯ {cmd}</b>
                <div>{output}</div>
              </div>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(input);
            }}
          >
            <b>❯</b>
            <input
              ref={prompt}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Terminal command"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              autoCapitalize="off"
              maxLength={100}
              placeholder="Enter command"
              onKeyDown={(e) => {
                if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
                e.preventDefault();
                index.current = Math.min(
                  history.current.length,
                  Math.max(0, index.current + (e.key === "ArrowUp" ? -1 : 1)),
                );
                setInput(history.current[index.current] || "");
              }}
            />
            <button aria-label="Run command">
              <CornerDownLeft size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
