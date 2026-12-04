import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectArtwork } from "@/components/visuals/ProjectArtwork";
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
    <Link className="quiet-link" href="/#projects"><ArrowLeft size={15} aria-hidden="true" /> Selected work</Link>
    <header className="detail-header">
      <p className="eyebrow">{project.category} / {project.status}</p>
      <h1 className="editorial-title">{project.title}<em>.</em></h1><p>{project.description}</p>
      <dl className="detail-facts"><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Tech stack</dt><dd>{project.technologies.join(", ")}</dd></div></dl>
      <div className="detail-links">
        {project.github && <a className="quiet-link" href={project.github}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>}
        {project.demo && <a className="quiet-link" href={project.demo}>Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </div>
    </header>
    <ProjectArtwork project={project} priority />
    {project.mediaNote && <p className="project-media-note">{project.mediaNote}</p>}
    <section className="detail-text" aria-label="Case study">{sections.map(([title,text]) => text && <div key={title} data-reveal><h2>{title}</h2><p>{text}</p></div>)}</section>
    {study.architecture.length > 0 && <section className="detail-architecture" data-reveal><h2>Architecture</h2><ol>{study.architecture.map((step) => <li key={step}>{step}</li>)}</ol></section>}
    {!!project.screenshots?.length && <section className="detail-gallery"><h2>Screenshots</h2>
      {project.screenshots.map(({src,alt,caption}) => <figure className="detail-figure" key={src}><a href={src} target="_blank" rel="noopener noreferrer"><Image src={src} alt={alt} width={1700} height={874} sizes="(max-width: 760px) 90vw, 890px" /></a>{caption && <figcaption>{caption}</figcaption>}</figure>)}
    </section>}
    <div className="detail-bottom"><Link className="quiet-link" href="/#projects"><ArrowLeft size={15} aria-hidden="true" /> All projects</Link></div>
  </main>;
}
