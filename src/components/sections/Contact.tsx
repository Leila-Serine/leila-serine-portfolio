"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { ProfessionalLinks } from "@/components/layout/ProfessionalLinks";
import { useContactDialog } from "@/components/layout/ContactDialog";
import { MetalType } from "@/components/visuals/MetalType";
import { SculptureStage } from "@/components/visuals/SculptureStage";

export function Contact({ resume }: { resume: string | null }) {
  const openContact = useContactDialog();
  const section = useRef<HTMLElement>(null);

  return <section ref={section} className="chapter contact-chapter" id="contact" aria-labelledby="contact-title" tabIndex={-1} data-optical>
    <div className="site-width contact-layout">
      <div className="contact-copy" data-reveal>
        <p className="eyebrow" data-reveal-item>Contact</p>
        <h2 id="contact-title" className="editorial-title kinetic-title" data-reveal-item>Let’s <MetalType>talk.</MetalType></h2>
        <p data-reveal-item>I’m interested in frontend projects, software engineering internships, and conversations about making interfaces easier to use.</p>
        <div className="contact-links" data-reveal-item>
          <button type="button" className="light-button" aria-haspopup="dialog" aria-controls="contact-dialog" data-magnetic onClick={(event) => openContact(event.currentTarget)}>
            <span className="magnetic-text">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></span>
          </button>
          <ProfessionalLinks resume={resume} />
        </div>
      </div>
      <div className="contact-art"><SculptureStage section={section} variant="contact" /></div>
    </div>
  </section>;
}
