import { ArrowUp } from "lucide-react";
import { Identity } from "@/components/sections/Identity";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Playground } from "@/components/sections/Playground";
import { Contact } from "@/components/sections/Contact";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { siteOrigin } from "@/lib/site";
import { getResume } from "@/lib/resume";

export default async function Home() {
  const sameAs = [portfolio.github, portfolio.linkedin].filter(Boolean);
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: portfolio.name,
    jobTitle: portfolio.role, url: siteOrigin, homeLocation: { "@type": "Country", name: portfolio.location },
    affiliation: { "@type": "CollegeOrUniversity", name: portfolio.school },
    sameAs: sameAs.length ? sameAs : undefined,
  };

  return <>
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Identity/><Projects/><Playground projects={projects.map(({slug,title,technologies}) => ({slug,title,technologies}))}/><About/><Contact resume={await getResume()}/>
    </main>
    <footer className="site-width site-footer">
      <span>© {new Date().getUTCFullYear()} {portfolio.displayName}</span>
      <a href="#home">Back to index <ArrowUp size={14}/></a>
    </footer>
  </>;
}
