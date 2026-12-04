import { ArrowDownRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { MetalType } from "@/components/visuals/MetalType";
import { PortraitStudy } from "@/components/visuals/PortraitStudy";

export function About() {
  return <section id="about" className="chapter about-chapter" aria-labelledby="about-title" tabIndex={-1} data-optical>
    <div className="site-width about-composition">
      <header className="about-heading">
        <p className="eyebrow">About</p>
        <h2 className="editorial-title kinetic-title" id="about-title">
          <span>The person</span><span><MetalType>behind the work.</MetalType></span>
        </h2>
      </header>
      <PortraitStudy />
      <div className="about-intro" data-reveal>
        <p className="about-lead" data-reveal-item>I’m drawn to the moment when a complex workflow becomes an interface that feels natural to use.</p>
        <p className="about-note" data-reveal-item>I specialize in information systems at ESI and explore human–computer interaction through frontend work and interface design.</p>
        <dl className="about-facts" data-reveal-item>
          <div><dt>Based in</dt><dd>{portfolio.location}</dd></div>
          <div><dt>Languages</dt><dd>{portfolio.languages.map(({ name }) => name).join(" · ")}</dd></div>
          <div><dt>Away from the screen</dt><dd>{portfolio.personalInterests.join(" · ")}</dd></div>
        </dl>
        <a href="#education" className="quiet-link" data-reveal-item>Education &amp; experience <ArrowDownRight size={17} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}

export function Education() {
  return <section id="education" className="chapter education-chapter" aria-labelledby="education-title" tabIndex={-1}>
    <div className="site-width education-layout">
      <header data-reveal>
        <p className="eyebrow">Education &amp; experience</p>
        <h2 id="education-title" className="editorial-title">Study into<br /><MetalType>practice.</MetalType></h2>
      </header>
      <div className="timeline">
        <div className="timeline-line" aria-hidden="true" />
        <ol>
          {[portfolio.education[0], ...portfolio.experience, portfolio.education[1]].map((entry) => <li key={entry.title} data-reveal>
            <p className="eyebrow timeline-date" data-reveal-item>{entry.period}</p>
            <h3 data-reveal-item>{entry.title}</h3>
            <p data-reveal-item>{entry.detail}</p>
            {"project" in entry && <a data-reveal-item className="quiet-link" href={"/projects/" + entry.project + "/"}>View case study <ArrowDownRight size={15} aria-hidden="true" /></a>}
          </li>)}
        </ol>
      </div>
    </div>
  </section>;
}
