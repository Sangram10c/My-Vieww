import { ArrowUpRight, Github } from "lucide-react";
import { SITE } from "@/lib/constants";
import { techStack } from "@/utils/techStack";
import { Magnetic } from "./ui/Magnetic";
import { Reveal } from "./ui/section-header";

function CommitGraph({ fork = false }: { fork?: boolean }) {
  return (
    <svg className="commits" aria-hidden viewBox="0 0 100 72" fill="none" stroke="currentColor">
      <path d="M0 51H100" />
      {fork && <path d="M12 51C26 51 26 20 42 20H59C73 20 74 51 88 51" />}
      <path
        className="commit-path"
        pathLength="100"
        d={fork ? "M0 51H12C26 51 26 20 42 20H59C73 20 74 51 88 51H100" : "M0 51H100"}
      />
      {[12, 50, 88].map((x) => (
        <circle key={x} cx={x} cy={fork && x === 50 ? 20 : 51} r="4.5" />
      ))}
    </svg>
  );
}

function CodeStack() {
  return (
    <div className="code-stack" aria-hidden>
      <div>
        <i />
        <i />
        <i>
          <svg viewBox="0 0 200 144" fill="none" stroke="currentColor">
            <path d="M0 26H200" />
            <path d="M14 14h26" strokeDasharray="4 5" strokeWidth="4" />
            <path d="M16 50H66M32 72H78M32 94H64M16 116H47" strokeWidth="6" opacity=".52" />
            <path
              className="code-lines"
              pathLength="100"
              d="M75 50H117M87 72H134M74 94H163M57 116H88"
              strokeWidth="6"
            />
          </svg>
        </i>
      </div>
    </div>
  );
}

export default function Overview() {
  return (
    <section id="overview" className="wrap chapter overview" aria-label="Overview">
      <div className="bento" data-reveal data-motion>
        <div className="tile build" data-tilt data-rise>
          <span className="kicker">IVAR — Beyond the Code</span>
          <h2>
            <Reveal>Scalable web & mobile applications.</Reveal>
          </h2>
          <p>Marketplace platforms · Real-time systems · Applied GenAI · End-to-end delivery</p>
          <div className="flex flex-wrap gap-4">
            {techStack.map(({ name, icon: Icon, url }) => (
              <Magnetic
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                title={name}
              >
                <Icon size={25} />
              </Magnetic>
            ))}
          </div>
        </div>
        <a className="tile career" href="#experience" data-tilt data-rise>
          <span className="mono">
            Experience <ArrowUpRight />
          </span>
          <strong data-count="1.5">1.5</strong> Years across 3 companies
          <CommitGraph />
        </a>
        <a
          className="tile count"
          href={SITE.github}
          target="_blank"
          rel="noreferrer"
          data-tilt
          data-rise
        >
          <span className="mono">
            <Github />
            GitHub <ArrowUpRight />
          </span>
          <strong>
            <span data-count="35">35</span>+
          </strong>{" "}
          Repositories
          <CommitGraph fork />
        </a>
        <a className="tile total" href="#projects" data-tilt data-rise>
          <CodeStack />
          <span className="mono">
            Selected & archived <ArrowUpRight />
          </span>
          <strong>
            <span data-count="13">13</span>+
          </strong>{" "}
          Projects
        </a>
      </div>
    </section>
  );
}
