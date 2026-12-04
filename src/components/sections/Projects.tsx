import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { BuildStory } from "./BuildStory";
import { ProjectPlate } from "@/components/visuals/ProjectPlate";

export function Projects() {
  const [featured, ...others] = projects;
  if (!featured) return null;
  return <>
    <BuildStory project={featured}/>
    {others.length > 0 && <section className="site-width project-list" aria-label="More projects">
      {others.map((project) => <article className="project-entry has-image" key={project.slug}>
        {project.previewImage ? <figure><Image src={project.previewImage.src} alt={project.previewImage.alt} fill sizes="(max-width: 720px) 90vw, 50vw"/></figure>
          : <ProjectPlate visual={project.visual}/>}
        <div>
          <p className="terminal-label">{project.category} · {project.status}</p>
          <h3>{project.title}</h3><p>{project.description}</p>
          <Link className="text-link" href={`/projects/${project.slug}/`}>Read the case study <ArrowUpRight size={15}/></Link>
        </div>
      </article>)}
    </section>}
  </>;
}
