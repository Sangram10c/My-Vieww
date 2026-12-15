import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/lib/portfolio";
import { Magnetic, Roll } from "./ui/Magnetic";
import { SectionHeader, Reveal } from "./ui/section-header";

const previews = ["", "home", "tasks", "markd", ""];
type Project = (typeof projects)[number];

function Links({ project: p }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 mt-5">
      <Magnetic href={p.gitLink} className="text-link" target="_blank" rel="noreferrer">
        <Github />
        <Roll>GitHub</Roll>
      </Magnetic>
      {p.liveLink !== p.gitLink && (
        <Magnetic href={p.liveLink} className="text-link" target="_blank" rel="noreferrer">
          <Roll>View Project</Roll>
          <ArrowUpRight />
        </Magnetic>
      )}
    </div>
  );
}

function Poster({ pulse }: { pulse: boolean }) {
  return (
    <div className={"poster " + (pulse ? "pulse" : "twin")} data-motion>
      <svg aria-hidden viewBox="0 0 640 480" fill="none" stroke="currentColor">
        {Array.from({ length: pulse ? 54 : 82 }, (_, i) =>
          pulse ? (
            <path
              key={i}
              d="M-10 220H138L174 175 208 264 260 64 313 408 360 158 393 238 438 203 465 220H660"
              transform={`translate(${i * 2 - 54} ${i * 2 - 54})`}
              opacity={1 - i / 58}
            />
          ) : (
            <ellipse
              key={i}
              cx={238 + i * 2}
              cy="240"
              rx="144"
              ry="216"
              transform={`rotate(${i * 2.2} 320 240)`}
              strokeWidth={i % 8 ? 1 : 2}
              opacity={0.55 + 0.35 * Math.sin(i * 0.17)}
            />
          ),
        )}
        {pulse && (
          <path
            className="heartbeat"
            pathLength="100"
            strokeWidth="3"
            d="M-10 220H138L174 175 208 264 260 64 313 408 360 158 393 238 438 203 465 220H660"
          />
        )}
      </svg>
      <strong>{pulse ? "Patient Pulse" : "Digital Twin"}</strong>
    </div>
  );
}

export function Projects() {
  return (
    <section className="wrap chapter" id="projects">
      <SectionHeader number="02" title="Selected work" label="Featured projects" />
      <div className="stack">
        {projects
          .filter((p) => p.featured)
          .map((p, i) => (
            <article key={p.title} className="work-card" data-reveal>
              <div className="work-info">
                <span className="mono" data-rise>
                  0{i + 1} / 05
                </span>
                <h3>
                  <Reveal>{p.title}</Reveal>
                </h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Links project={p} />
              </div>
              <a
                href={p.liveLink}
                aria-label={"View " + p.title}
                className="preview"
                target="_blank"
                rel="noreferrer"
                data-cursor="View"
                data-mask
              >
                <div className="parallax">
                  <div data-tilt>
                    {previews[i] ? (
                      <div className="browser">
                        <div>
                          <i />
                          <i />
                          <i />
                        </div>
                        <Image
                          src={"/work/" + previews[i] + ".png"}
                          alt={p.title + " preview"}
                          width={1440}
                          height={960}
                          sizes="(max-width:960px) 85vw, 48vw"
                        />
                      </div>
                    ) : (
                      <Poster pulse={i === 4} />
                    )}
                  </div>
                </div>
              </a>
            </article>
          ))}
      </div>
      <div className="archive">
        <h3 className="kicker">More projects</h3>
        <div className="grid md:grid-cols-2 gap-x-14">
          {projects
            .filter((p) => !p.featured)
            .map((p) => (
              <article key={p.title}>
                <h4>
                  <Magnetic href={p.liveLink} target="_blank" rel="noreferrer" data-cursor="View">
                    {p.title}
                    <ArrowUpRight />
                  </Magnetic>
                </h4>
                <p>{p.description}</p>
                <small>{p.tech.join(" / ")}</small>
                <Links project={p} />
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
