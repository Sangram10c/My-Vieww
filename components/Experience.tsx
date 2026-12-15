import { experiences } from "@/lib/portfolio";
import { ArrowUpRight, Globe, Images, Linkedin } from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import type { ElementType } from "react";
import { Stage } from "./scene/Stage";
import { Magnetic } from "./ui/Magnetic";
import { SectionHeader, Reveal } from "./ui/section-header";

const icons: Record<string, ElementType> = {
  Website: Globe,
  LinkedIn: Linkedin,
  Gallery: Images,
  "App Store": FaApple,
  "Google Play": FaGooglePlay,
};

export default function Experience() {
  return (
    <section id="experience" className="wrap chapter">
      <SectionHeader number="01" title="Experience" label="Professional timeline" />
      <div className="timeline">
        <div className="timeline-progress" aria-hidden />
        {experiences.map((job) => (
          <article key={job.company} data-reveal data-scene={job.scene}>
            <div className="employer">
              <p className="mono">
                {job.date} &nbsp; / &nbsp; {job.location}
              </p>
              <h3>
                <Reveal>{job.company}</Reveal>
              </h3>
              <p>{job.role}</p>
              <div className="company-links">
                {job.links.map(({ label, href }) => {
                  const Icon = icons[label] ?? Globe;
                  return (
                    <Magnetic
                      key={href}
                      href={href}
                      aria-label={label + " · " + job.company}
                      className="text-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon aria-hidden size={15} />
                      {label}
                      <ArrowUpRight aria-hidden />
                    </Magnetic>
                  );
                })}
              </div>
              <div className="role-art" aria-hidden />
            </div>
            <div className="role-details" data-rise>
              <p className="company-summary">{job.summary}</p>
              <h4>{job.highlight}</h4>
              <ul>
                {job.description.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <div className="tags">
                {job.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
        <Stage timeline />
      </div>
    </section>
  );
}
