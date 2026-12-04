import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Languages } from "lucide-react";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";

export function About() {
  return <section id="about" className="about-section site-width" aria-labelledby="about-heading">
    <div className="about-heading">
      <p className="terminal-label section-tag"><span>04</span> / ABOUT</p>
      <h2 id="about-heading">From ESI<br/> to the web<span>.</span></h2>
      <p className="about-aside">Away from my screen, I enjoy {portfolio.personalInterests.join(" and ").toLowerCase()}.</p>
    </div>
    <div className="about-content">
      <p className="about-lede">{portfolio.academicYear}. {portfolio.positioning}.</p>
      {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <div className="bio-record">
        <p id="education" className="terminal-label bio-record-label"><GraduationCap size={18}/> EDUCATION</p>
        {portfolio.education.map(({title,period,detail}) => <div key={title} className="bio-row">
          <time>{period}</time><div><h3>{title}</h3><p>{detail}</p></div>
        </div>)}
      </div>
      <div className="bio-record">
        <p className="terminal-label bio-record-label"><BriefcaseBusiness size={17}/> EXPERIENCE</p>
        <div className="bio-row"><div><h3>{portfolio.experience.title}</h3><p>{portfolio.experience.detail}</p>
          <Link className="text-link" href={`/projects/${portfolio.experience.project}/`}>Explore the project <ArrowUpRight size={14}/></Link></div></div>
      </div>
      <div className="bio-record">
        <p className="terminal-label bio-record-label"><Languages size={17}/> LANGUAGES</p>
        <dl className="language-list">{portfolio.languages.map(({name,level}) => <div key={name}><dt>{name}</dt><dd>{level}</dd></div>)}</dl>
      </div>
    </div>
  </section>;
}
