import { ArrowUpRight, Download, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Magnetic, Roll } from "./ui/Magnetic";
import { Reveal } from "./ui/section-header";
import { CopyEmail } from "./SocialLinks";

export default function Contact() {
  return (
    <section className="contact chapter" id="contact" data-reveal>
      <div className="wrap relative">
        <div className="echo" aria-hidden>
          <div className="static-art" />
        </div>
        <div className="mono status">Open to work</div>
        <h2 className="display">
          <Reveal>HAVE SOMETHING</Reveal>
          <br />
          <Reveal>INTERESTING TO BUILD?</Reveal>
        </h2>
        <Magnetic className="display talk" href={"mailto:" + SITE.email}>
          <Roll>LET’S TALK.</Roll>
          <ArrowUpRight />
        </Magnetic>
        <p>Open to full-time roles, freelance projects, and interesting collaborations.</p>
        <div className="contact-methods">
          <div className="flex items-center">
            <Magnetic className="text-link" href={"mailto:" + SITE.email}>
              {SITE.email}
            </Magnetic>
            <CopyEmail />
          </div>
          <Magnetic className="text-link" href={"tel:" + SITE.phone.replaceAll(" ", "")}>
            <Phone />
            {SITE.phone}
          </Magnetic>
          <Magnetic className="text-link" href={SITE.resume} download>
            <Download />
            Resume
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
