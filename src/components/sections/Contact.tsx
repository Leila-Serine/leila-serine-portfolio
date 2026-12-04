"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/data/portfolio";

export function Contact({ resume }: { resume: string | null }) {
  const [status, setStatus] = useState("");
  return <section id="contact" className="closing" aria-labelledby="contact-heading">
    <div className="site-width closing-inner" onPointerMove={(event) => {
      if (event.pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      const box = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - box.left}px`);
      event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - box.top}px`);
    }}>
      <div className="closing-art" aria-hidden="true"/>
      <p className="terminal-label section-tag"><span>05</span> / CONTACT</p>
      <h2 id="contact-heading">Let’s talk<br/> software<span>.</span></h2>
      <div className="closing-links">
        {portfolio.email && <>
          <a className="blue-button" href={`mailto:${portfolio.email}`}><Mail size={17}/> Email me</a>
          <button type="button" className="text-link" onClick={async () => {
            if (!portfolio.email) return;
            try { await navigator.clipboard.writeText(portfolio.email); setStatus("Email copied."); }
            catch { setStatus(portfolio.email); }
          }}>Copy address</button>
        </>}
        {portfolio.github && <a className="text-link" href={portfolio.github}>GitHub <ArrowUpRight size={15}/></a>}
        {portfolio.linkedin && <a className="text-link" href={portfolio.linkedin}>LinkedIn <ArrowUpRight size={15}/></a>}
        {resume && <a className="text-link" href={resume}>Résumé <ArrowUpRight size={15}/></a>}
        {!(portfolio.email || portfolio.github || portfolio.linkedin || resume) && <p>Contact information will be added here.</p>}
      </div>
      <p className="contact-status" role="status">{status}</p>
    </div>
  </section>;
}
