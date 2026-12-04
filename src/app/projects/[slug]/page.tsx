import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectPlate } from "@/components/visuals/ProjectPlate";
import { siteOrigin } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  const url = siteOrigin ? `/projects/${slug}/` : undefined;
  return {
    title: project.title, description: project.description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { title: project.title, description: project.description, url, type: "article", images: siteOrigin ? [project.previewImage?.src ?? "/social.png"] : undefined },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const study = project.caseStudy;
  const sections = [
    ["Problem", study.problem], ["Solution", study.solution], ["Implementation", study.implementation],
    ["Technical decisions", study.decisions], ["Challenges", study.challenges], ["Result", study.result], ["Lessons", study.lessons],
  ];

  return <main id="main-content" tabIndex={-1} className="site-width detail-page">
    <Link className="text-link" href="/#projects"><ArrowLeft size={15}/> Selected work</Link>
    <header className="detail-header">
      <p className="terminal-label section-tag">{project.category} / {project.status}</p>
      <h1>{project.title}<span>.</span></h1><p>{project.description}</p>
      <dl className="detail-facts"><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Tech stack</dt><dd>{project.technologies.join(", ")}</dd></div></dl>
      <div className="detail-links">
        {project.github && <a className="text-link" href={project.github}>GitHub <ArrowUpRight size={16}/></a>}
        {project.demo && <a className="text-link" href={project.demo}>Live demo <ArrowUpRight size={16}/></a>}
      </div>
    </header>
    {project.previewImage ? <figure className="detail-figure"><Image src={project.previewImage.src} alt={project.previewImage.alt} fill priority sizes="92vw"/></figure> : <ProjectPlate visual={project.visual}/>}
    <section className="detail-text" aria-label="Case study">{sections.map(([title,text]) => text && <div key={title}><h2>{title}</h2><p>{text}</p></div>)}</section>
    <section className="detail-architecture"><h2>Architecture</h2><ol>{study.architecture.map((step) => <li key={step}>{step}</li>)}</ol></section>
    {!!project.screenshots?.length && <section className="detail-gallery"><h2>Screenshots</h2>
      {project.screenshots.map(({src,alt}) => <figure className="detail-figure" key={src}><Image src={src} alt={alt} fill sizes="92vw"/></figure>)}
    </section>}
  </main>;
}
