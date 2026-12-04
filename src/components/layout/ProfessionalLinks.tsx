import Image from "next/image";
import { portfolio } from "@/data/portfolio";

export function ProfessionalLinks({ resume }: { resume?: string | null }) {
  return <div className="professional-links">
    <a className="quiet-link" href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">
      <Image src="/brands/linkedin.svg" alt="" width={19} height={19} /> LinkedIn
    </a>
    <a className="quiet-link" href={portfolio.github} target="_blank" rel="noopener noreferrer">
      <Image src="/brands/github.svg" alt="" width={19} height={19} /> GitHub
    </a>
    {resume && <a className="quiet-link" href={resume} target="_blank" rel="noopener noreferrer">Résumé</a>}
  </div>;
}
