"use client";
import { useState } from "react";
import { skills } from "@/utils/skills";
import { SectionHeader } from "./ui/section-header";

const groups = [
  [
    "Frontend & mobile",
    "React|Next.js|JavaScript|TypeScript|React Native|Expo|Motion|React Query|Tailwind|Redux",
  ],
  ["Backend & real-time", "NestJS|Node.js|REST APIs|Express|Socket.io|Python"],
  ["Data", "MongoDB|PostgreSQL|Prisma|Mongoose|Redis"],
  ["Artificial intelligence", "GenAI|HuggingFace|LangChain"],
  ["Design & infrastructure", "Git|Turborepo|Docker|DevOps|AWS|Figma"],
].map(([title, items]) => ({
  title,
  items: items.split("|").map((name) => skills.find((s) => s.name === name)!),
}));

export default function Skills() {
  const [selection, select] = useState(groups[0].items[0]);
  const active = groups.find((g) => g.items.includes(selection))!;
  const points = active.items.map((item, i) => {
    const a = (i * Math.PI * 2) / active.items.length - Math.PI / 2;
    return { item, x: 50 + 39 * Math.cos(a), y: 50 + 39 * Math.sin(a) };
  });
  return (
    <section id="skills" className="wrap chapter">
      <SectionHeader number="03" title="Tech stack" label="Tools & technologies" />
      <div className="skills-layout">
        <div className="constellation" data-motion>
          <svg aria-hidden viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" strokeDasharray=".1 1.1" />
            <circle cx="50" cy="50" r="39" />
            {points.map(({ x, y, item }) => (
              <path
                key={item.name}
                d={`M50 50 L${x} ${y}`}
                className={item === selection ? "on" : ""}
              />
            ))}
          </svg>
          <div className="gyroscope" aria-hidden>
            <i />
            <i />
            <i />
          </div>
          <div className="nucleus" aria-live="polite">
            <selection.icon key={selection.name} />
            <strong>{selection.name}</strong>
            <small>{active.title}</small>
          </div>
          {points.map(({ item, x, y }) => (
            <button
              key={item.name}
              style={{ left: x + "%", top: y + "%" }}
              aria-label={item.name}
              aria-pressed={item === selection}
              onFocus={() => select(item)}
              onPointerEnter={() => select(item)}
              onClick={() => select(item)}
            >
              <item.icon />
            </button>
          ))}
        </div>
        <div>
          {groups.map((group) => (
            <div className="skill-group" key={group.title} data-selected={group === active}>
              <h3 className="mono">{group.title}</h3>
              <div className="flex flex-wrap gap-x-5">
                {group.items.map((item) => (
                  <button
                    key={item.name}
                    aria-pressed={item === selection}
                    onPointerEnter={() => select(item)}
                    onFocus={() => select(item)}
                    onClick={() => select(item)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
