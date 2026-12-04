"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Box, Braces, Layers3, Route, ScanLine } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { useScrollScene } from "@/components/animations/useScrollScene";
import type { Project } from "@/data/projects";

const icons = [ScanLine, Route, Layers3, Braces, Box];
const positions = [[78,153],[192,103],[311,153],[424,221],[540,153]];
const diagramWires = ["M78 153H133L155 103H192","M192 103H248L270 153H311","M311 153H365L391 221H424","M424 221H475L506 153H540"];
const wythinNodes = ["Focus & routines", "Workspace", "Next.js + React", "Focus timer", "Landing page"];

export function BuildStory({ project }: { project: Project }) {
  const track = useRef<HTMLElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const manual = useRef(false);
  const displayed = useRef(0);
  const reduced = useReducedMotion();
  const chapters = [
    { label: "Problem", title: "The problem", text: project.caseStudy.problem },
    { label: "Design", title: "The approach", text: project.caseStudy.solution },
    { label: "Architecture", title: "Architecture", text: project.caseStudy.architecture.join(" → ") },
    { label: "Build", title: "Implementation", text: project.caseStudy.implementation },
    { label: "Result", title: "The result", text: project.caseStudy.result },
  ];

  const playback = useMemo(() => ({
    start: "top 84px",
    end: "bottom 65%",
    onProgress(progress: number) {
      const element = shell.current;
      if (!element) return;
      element.style.setProperty("--build-progress", progress.toFixed(4));
      if (manual.current || matchMedia("(max-width: 760px)").matches) return;
      const next = Math.min(4, Math.floor(progress * 5));
      if (next === displayed.current) return;
      displayed.current = next;
      setChapter(next);
    },
  }), []);
  useScrollScene(track, playback);

  useEffect(() => {
    function enableScroll() { manual.current = false; }
    function handleScrollKey(event: KeyboardEvent) {
      if (["PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"].includes(event.key)
        && !(event.target instanceof HTMLElement && event.target.closest("input, select, button"))) enableScroll();
    }
    window.addEventListener("wheel", enableScroll, {passive: true});
    window.addEventListener("touchmove", enableScroll, {passive: true});
    window.addEventListener("keydown", handleScrollKey);
    return () => {
      window.removeEventListener("wheel", enableScroll);
      window.removeEventListener("touchmove", enableScroll);
      window.removeEventListener("keydown", handleScrollKey);
    };
  }, []);

  function perspective(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--lean-x", `${(event.clientY - box.top - box.height / 2) / box.height * -4}deg`);
    event.currentTarget.style.setProperty("--lean-y", `${(event.clientX - box.left - box.width / 2) / box.width * 6}deg`);
  }

  return <section id="projects" className="build-section" aria-labelledby="work-heading" ref={track}>
    <div className="site-width build-sticky">
      <div className="build-intro">
        <p className="terminal-label section-tag"><span>02</span> / SELECTED WORK</p>
        <h2 id="work-heading">{project.title}<span>.</span></h2>
        <p>{project.description}</p>
      </div>
      <div className="build-layout" ref={shell}>
        <div className="build-art" onPointerMove={perspective} onPointerLeave={(event) => {
          event.currentTarget.style.removeProperty("--lean-x");
          event.currentTarget.style.removeProperty("--lean-y");
        }}>
          <div className="build-instrument">
            <div className="build-toolbar terminal-label"><span><span className="status-tick"/> {project.category} / {project.status}</span><ArrowDownRight size={16}/></div>
            {project.previewImage ? <Image src={project.previewImage.src} alt={project.previewImage.alt} fill sizes="(max-width: 720px) 90vw, 55vw" className="build-image"/>
              : <div className="build-diagram" aria-hidden="true">
                <svg viewBox="0 0 620 300" preserveAspectRatio="none">
                  <path className="build-baseline" d="M39 153h542M78 60v180m114-180v180m119-180v180m113-180v180m116-180v180"/>
                  {diagramWires.map((wire, index) => <g key={wire}>
                    <path className="build-wire" d={wire}/>
                    <path className={index < chapter ? "build-wire-live is-ready" : "build-wire-live"} d={wire} pathLength="1"/>
                  </g>)}
                </svg>
                {positions.map(([x,y],index) => {
                  const Icon = icons[index];
                  return <span key={index} className={`build-node ${index === chapter ? "is-active" : ""} ${index < chapter ? "is-ready" : ""}`} style={{left: `${x/6.2}%`, top: `${y/3}%`}}>
                    <Icon size={20}/>{project.visual === "wythin" && <small>{wythinNodes[index]}</small>}
                  </span>;
                })}
              </div>}
            <div className="build-art-footer terminal-label"><span>{project.title} / {chapters[chapter].label}</span><span>0{chapter + 1} / 05</span></div>
          </div>
        </div>
        <div className="chapter-control">
          <div className="chapter-meter" aria-hidden="true"/>
          <div className="chapter-buttons" role="group" aria-label="Build chapters">
            {chapters.map(({label},index) => <button type="button" key={label} aria-pressed={chapter === index}
              onClick={() => { manual.current = true; displayed.current = index; setChapter(index); }}>
              <span className="terminal-label">0{index + 1}</span>{label}
            </button>)}
          </div>
          <div className="chapter-description">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={chapter} initial={{opacity:0, y:reduced ? 0 : 8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced ? 0 : 0.16}}>
                <h3>{chapters[chapter].title}</h3><p>{chapters[chapter].text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <Link className="text-link" href={`/projects/${project.slug}/`}>Read the case study <ArrowUpRight size={15}/></Link>
        </div>
      </div>
    </div>
  </section>;
}
