"use client";

import { useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowDown, ArrowUpRight, Crosshair } from "lucide-react";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { Circuit, circuitPath, getPoints } from "@/components/visuals/Circuit";
import { useScrollScene } from "@/components/animations/useScrollScene";

export function Identity() {
  const track = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const interests = portfolio.interests;
  const active = hovered ?? selected;
  const current = interests[active];
  const points = getPoints(0, interests.length);
  const story = useMemo(() => ({
    start: "top -12%",
    end: "bottom 74%",
    onProgress(value: number) {
      const element = field.current;
      if (!element) return;
      const progress = value * value * (3 - 2 * value);
      element.style.setProperty("--scene", progress.toFixed(4));
      const points = getPoints(progress, interests.length);
      element.querySelectorAll<SVGPathElement>("[data-wire]").forEach((wire, index) => {
        wire.setAttribute("d", circuitPath(points[index], index, progress));
      });
      element.querySelectorAll<HTMLElement>("[data-node]").forEach((node, index) => {
        node.style.left = `${points[index][0] / 7.2}%`;
        node.style.top = `${points[index][1] / 4.9}%`;
      });
    },
  }), [interests.length]);
  useScrollScene(track, story);

  function illuminate(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  }

  const related = projects.filter((project) => current.projects?.includes(project.slug));

  return <div className="identity-wrap">
    <div ref={track} className="site-width identity-track">
      <section id="home" className="hero-intro" aria-labelledby="name-heading">
        <p className="terminal-label hero-kicker"><span className="online-dot"/> PERSONAL PORTFOLIO</p>
        <h1 id="name-heading" aria-label={portfolio.name}>
          <span className="hero-cut"><span>{portfolio.givenName}</span></span>
          <span className="hero-cut"><span>{portfolio.familyName}<em>.</em></span></span>
        </h1>
        <p className="hero-position">{portfolio.positioning} <span>/</span> {portfolio.schoolShort}</p>
        <p className="hero-description">{portfolio.introduction}</p>
        <a className="blue-button hero-button" href="#skills">Explore my toolkit <ArrowDown size={17}/></a>
        <span className="hero-location terminal-label"><Crosshair size={14}/> BASED IN {portfolio.location.toUpperCase()}</span>
      </section>

      <div className="field-column">
        <figure ref={field} className="signal-field" onPointerMove={illuminate}>
          <div className="field-heading terminal-label"><span><span className="status-tick"/> TECHNICAL TOOLKIT</span><span>ESI <em>/</em> DZ</span></div>
          <div className="field-art">
            <Circuit count={interests.length} active={active}/>
            {interests.map((interest, index) => <button type="button" data-node key={interest.id}
              className={`field-node ${index === active ? "is-active" : ""}`}
              style={{ left: `${points[index][0] / 7.2}%`, top: `${points[index][1] / 4.9}%`, "--wire-order": index } as CSSProperties}
              aria-label={`Inspect ${interest.label}`} aria-pressed={index === active}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(index); }}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setSelected(index)} onClick={() => setSelected(index)}>
              <span className="node-square"/><span className="node-label">{interest.label}</span>
            </button>)}
          </div>
          <figcaption className="field-readout">
            <div className="readout-key"><span className="terminal-label">{current.type}</span><strong>{current.label}</strong></div>
            <div className="readout-text" aria-live={hovered === null ? "polite" : "off"}>
              <p>{current.description}</p>
              {related.length > 0 && <ul>{related.map((project) => <li key={project.slug}><Link href={`/projects/${project.slug}/`}>{project.title} <ArrowUpRight size={13}/></Link></li>)}</ul>}
            </div>
          </figcaption>
        </figure>
      </div>

      <section className="interest-section" id="skills" aria-labelledby="interests-heading">
        <p className="terminal-label section-tag"><span>01</span> / TECHNICAL TOOLKIT</p>
        <h2 id="interests-heading">How I build<span>.</span></h2>
        <p className="interest-intro">From a responsive React interface to the SQL queries that organize its data.</p>
        <div className="interest-index" aria-label="Explore skills">
          {interests.map((interest, index) => <div className="interest-row" key={interest.id}>
            <button type="button" aria-expanded={selected === index} aria-controls={`interest-${interest.id}`} onClick={() => setSelected(index)}>
              <span className="terminal-label">0{index + 1}</span><strong>{interest.label}</strong><ArrowUpRight size={17}/>
            </button>
            <div className="interest-row-body" id={`interest-${interest.id}`} hidden={selected !== index}>
              <p>{interest.description}</p>
              <ul className="tech-tags">{interest.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              {projects.filter((project) => interest.projects?.includes(project.slug)).map((project) =>
                <Link key={project.slug} href={`/projects/${project.slug}/`}>{project.title} <ArrowUpRight size={13}/></Link>)}
            </div>
          </div>)}
        </div>
      </section>
    </div>
  </div>;
}
