import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectArtwork } from "@/components/visuals/ProjectArtwork";
import { MetalType } from "@/components/visuals/MetalType";
import { WorkRail } from "./WorkRail";

export function Projects() {
  const featured = projects.slice(0, 3);
  return <section id="projects" className="chapter work-chapter" aria-labelledby="work-title" tabIndex={-1} data-optical>
    <div className="site-width">
      <header className="chapter-heading work-heading">
        <p className="eyebrow">Projects</p>
        <h2 className="editorial-title kinetic-title" id="work-title">Selected <MetalType>work.</MetalType></h2>
      </header>
      <WorkRail count={featured.length}>
        {featured.map((project, index) => <article className="work-card" key={project.slug} data-index={index}>
          <ProjectArtwork project={project} />
          <div className="work-copy">
            <p className="eyebrow">{project.category} <span> / </span> {project.status}</p>
            <h3><Link href={"/projects/" + project.slug + "/"}>{project.title}<ArrowUpRight aria-hidden="true" /></Link></h3>
            <p>{project.description}</p>
            <p className="work-role">{project.role}</p>
            {project.mediaNote && <p className="project-media-note">{project.mediaNote}</p>}
            <ul className="technology-list" aria-label="Technologies">{project.technologies.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </div>
        </article>)}
      </WorkRail>
      <div className="work-index" data-reveal>
        <h3 className="eyebrow" data-reveal-item>More projects</h3>
        {projects.slice(featured.length).map((project) => <Link key={project.slug} href={"/projects/" + project.slug + "/"} data-reveal-item>
          <div><strong>{project.title}</strong><small>{project.role} · {project.technologies.join(", ")}</small></div>
          <ArrowUpRight size={23} aria-hidden="true" />
        </Link>)}
      </div>
    </div>
  </section>;
}
