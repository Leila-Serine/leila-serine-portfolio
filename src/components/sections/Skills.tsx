"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Database } from "lucide-react";
import { useState } from "react";
import { projects } from "@/data/projects";
import { MetalType } from "@/components/visuals/MetalType";

type Tool = { label: string; icon?: string; context: string; project?: string };

const collections: { title: string; tools: Tool[] }[] = [
  { title: "Frontend", tools: [
    { label: "React", icon: "react", context: "Reusable interface components and the interactive focus timer.", project: "wythin" },
    { label: "Next.js", icon: "nextjs", context: "App Router for the Wythin landing page.", project: "wythin" },
    { label: "Tailwind CSS", icon: "tailwind", context: "Responsive styling for Wythin’s landing page.", project: "wythin" },
    { label: "HTML5", icon: "html", context: "Semantic structure for responsive web pages." },
    { label: "CSS3", icon: "css", context: "Responsive layouts, typography, and interface styling." },
  ] },
  { title: "Programming", tools: [
    { label: "TypeScript", icon: "typescript", context: "Typed React components and client-side state in Wythin.", project: "wythin" },
    { label: "JavaScript", icon: "javascript", context: "Browser interactions and dynamic web interfaces." },
    { label: "Python", icon: "python", context: "Initial orchestration and structured logs for a team project.", project: "refactoring-swarm" },
  ] },
  { title: "Data & backend", tools: [
    { label: "SQL", context: "Queries for retrieving and filtering records.", project: "sql-database" },
    { label: "MySQL", icon: "mysql", context: "Relational tables for academic work and the telecom platform.", project: "sql-database" },
    { label: "PHP", icon: "php", context: "Backend development as part of the Djezzy internship.", project: "djezzy-offers" },
    { label: "Laravel", icon: "laravel", context: "Telecom offer, order, and regional stock workflows.", project: "djezzy-offers" },
  ] },
  { title: "Tools & design", tools: [
    { label: "Git", icon: "git", context: "Version control and collaboration on team projects.", project: "refactoring-swarm" },
    { label: "GitHub", icon: "github", context: "Project repositories and shared development history.", project: "wythin" },
    { label: "Node.js", icon: "nodejs", context: "Foundations and the local development workflow for Next.js.", project: "wythin" },
    { label: "Figma", icon: "figma", context: "Wireframing and prototyping interface journeys." },
  ] },
];

export function Skills() {
  const [selected, setSelected] = useState<Tool>(collections[0].tools[0]);
  const project = projects.find(({ slug }) => slug === selected.project);

  return <section id="skills" className="chapter skills-chapter" aria-labelledby="skills-title" tabIndex={-1} data-optical>
    <div className="site-width">
      <header className="chapter-heading">
        <p className="eyebrow">Skills</p>
        <h2 className="editorial-title kinetic-title" id="skills-title">Technical <MetalType>toolkit.</MetalType></h2>
      </header>
      <div className="toolkit-layout">
        <div className="toolkit-wall" data-depth>
          {collections.map(({ title, tools }) => <section className="tool-group" key={title} data-active={tools.includes(selected)}>
            <h3 className="eyebrow">{title}</h3>
            <ul>
              {tools.map((tool) => <li key={tool.label}>
                <button type="button" className="tool-token" aria-pressed={tool === selected} aria-describedby="tool-context"
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") setSelected(tool); }}
                  onFocus={() => setSelected(tool)} onClick={() => setSelected(tool)}>
                  {tool.icon ? <Image src={"/brands/" + tool.icon + ".svg"} alt="" width={32} height={32} className={"tool-icon tool-icon-" + tool.icon} />
                    : <Database size={30} className="tool-icon" aria-hidden="true" />}
                  <span>{tool.label}</span>
                </button>
              </li>)}
            </ul>
          </section>)}
        </div>
        <aside className="tool-context" aria-label="Selected technology">
          {selected.icon ? <Image key={selected.icon} src={"/brands/" + selected.icon + ".svg"} alt="" width={74} height={74}
            className={"tool-context-icon tool-icon-" + selected.icon} /> : <Database size={64} className="tool-context-icon" aria-hidden="true" />}
          <div id="tool-context" aria-live="polite" aria-atomic="true">
            <h3 key={selected.label}>{selected.label}</h3>
            <p>{selected.context}</p>
          </div>
          {project && <Link className="quiet-link" href={"/projects/" + project.slug + "/"}>{project.title} <ArrowUpRight size={15} aria-hidden="true" /></Link>}
        </aside>
      </div>
    </div>
  </section>;
}
