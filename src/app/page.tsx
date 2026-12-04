import { ArrowUp } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About, Education } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { portfolio } from "@/data/portfolio";
import { siteOrigin } from "@/lib/site";
import { getResume } from "@/lib/resume";

export default async function Home() {
  const resume = await getResume();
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
      <Hero resume={resume} />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact resume={resume} />
    </main>
    <footer className="site-width site-footer">
      <span>© {new Date().getUTCFullYear()} Leila Sérine Bourguig</span>
      <a href="#home" className="quiet-link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
    </footer>
  </>;
}
