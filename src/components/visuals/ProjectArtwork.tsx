import Image from "next/image";
import type { Project } from "@/data/projects";
import { TiltSurface } from "./TiltSurface";

const monograms: Record<Project["visual"], string> = {
  wythin: "W", screening: "SH", offers: "D", database: "SQL", refactoring: "RS",
};

export function ProjectArtwork({ project, priority = false }: { project: Project; priority?: boolean }) {
  const layers = project.visual === "offers" ? project.screenshots?.slice(0, 2) : undefined;
  return <figure className={"project-art art-" + project.visual}>
    {project.previewImage ? <TiltSurface className={"project-stage" + (layers?.length ? " project-stage-layered" : "")}>
      {layers?.map(({ src }, index) => <div className={"project-screen project-screen-back layer-" + index} key={src} aria-hidden="true">
        <Image src={src} alt="" fill sizes="(max-width: 760px) 45vw, 430px" />
      </div>)}
      <div className="project-screen project-screen-front">
        <Image src={project.previewImage.src} alt={project.previewImage.alt} fill preload={priority} sizes="(max-width: 760px) 82vw, 700px" />
      </div>
    </TiltSurface> : <div className="project-object" aria-hidden="true">
      <i /><i /><i /><span>{monograms[project.visual]}</span>
    </div>}
  </figure>;
}
