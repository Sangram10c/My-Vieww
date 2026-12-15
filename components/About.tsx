import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Education } from "./Education";
import { SectionHeader, Reveal } from "./ui/section-header";
import { Magnetic } from "./ui/Magnetic";

export function About() {
  return (
    <section id="about" className="chapter wrap">
      <SectionHeader number="04" title="Beyond the code" label="About me" />
      <div className="bio">
        <figure>
          <div className="photo" data-mask>
            <Image
              className="parallax normal-only"
              src="/MyPhoto.png"
              alt="Sangram Chougule"
              fill
              sizes="(max-width:760px) 90vw, 40vw"
            />
            <Image
              className="bat-only"
              src="/batman1.png"
              alt="Alternate portrait"
              fill
              sizes="(max-width:760px) 90vw, 40vw"
            />
          </div>
          <figcaption className="mono flex justify-between">
            <span>{SITE.name}</span>
            {SITE.location}
          </figcaption>
        </figure>
        <div className="bio-copy" data-reveal>
          <h3>
            <Reveal>I’m Sangram Chougule.</Reveal>
          </h3>
          <p data-rise>
            I’m a software developer with 1.5 years of experience building scalable web and mobile
            applications using Next.js, React.js, NestJS, Node.js, and MongoDB. At eDealIndia, I worked
            on a large-scale e-commerce marketplace.
          </p>
          <p data-rise>
            I design RESTful APIs, develop marketplace solutions, and deliver features across frontend,
            backend, and mobile platforms. I hold a B.Tech in Computer Science from G H Raisoni
            University and a Diploma in Computer Engineering from Government Polytechnic Miraj.
          </p>
          <p data-rise>
            I’m curious about new tools and learn best by working with them. Outside of coding, you’ll
            find me bike riding or gaming. Both give me a fresh perspective when I come back to a tricky
            problem.
          </p>
          <div className="tags">
            {["Marketplace Dev", "REST APIs", "React Native", "GenAI", "Startups"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-7 mt-6">
            <Magnetic className="text-link" href={SITE.resume} target="_blank">
              Resume / CV <Download />
            </Magnetic>
            <Magnetic className="text-link" href="#contact">
              Get in touch <ArrowUpRight />
            </Magnetic>
          </div>
          <Education />
        </div>
      </div>
    </section>
  );
}
