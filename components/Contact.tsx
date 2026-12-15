import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Magnetic, Roll } from "./ui/Magnetic";
import { Reveal } from "./ui/section-header";
import { CopyEmail } from "./SocialLinks";
import { InquiryForm } from "./InquiryForm";

export default function Contact() {
  return (
    <section className="contact chapter" id="contact" data-reveal>
      <div className="wrap contact-layout">
        <div className="contact-copy">
          <div className="echo" aria-hidden>
            <div className="static-art" />
          </div>
          <div className="mono status">Open to work</div>
          <h2 className="display">
            <Reveal>Have something</Reveal>
            <br />
            <Reveal>interesting to build?</Reveal>
          </h2>
          <Magnetic className="display talk" href={"mailto:" + SITE.email}>
            <Roll>LET’S TALK.</Roll>
            <ArrowUpRight />
          </Magnetic>
          <p>Open to full-time roles, freelance projects, and interesting collaborations.</p>
          <div className="contact-methods">
            <div className="flex items-center">
              <Magnetic className="text-link" href={"mailto:" + SITE.email}>
                <Mail aria-hidden /> {SITE.email}
              </Magnetic>
              <CopyEmail />
            </div>
            <Magnetic className="text-link" href={"tel:" + SITE.phone.replaceAll(" ", "")}>
              <Phone aria-hidden /> {SITE.phone}
            </Magnetic>
            <Magnetic className="text-link" href={SITE.resume} download>
              <Download aria-hidden /> Resume
            </Magnetic>
          </div>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
