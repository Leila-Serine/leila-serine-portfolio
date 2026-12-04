export type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  visual: "wythin" | "screening" | "offers" | "database" | "refactoring";
  description: string;
  role: string;
  technologies: string[];
  github?: string;
  demo?: string;
  previewImage?: { src: string; alt: string };
  screenshots?: { src: string; alt: string }[];
  caseStudy: {
    problem: string;
    solution: string;
    decisions: string;
    architecture: string[];
    implementation: string;
    result: string;
    challenges?: string;
    lessons?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "wythin", title: "Wythin", category: "Personal project", status: "In progress", visual: "wythin",
    description: "A productivity web app designed to bring goals, tasks, habits, and focus sessions into one workspace.",
    role: "Designer and frontend developer", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Leila-Serine/wythin",
    caseStudy: {
      problem: "Goals, daily tasks, recurring habits, and focused work are different views of the same day. Wythin explores how to bring them into one workspace.",
      solution: "A calm, responsive dashboard organizes productivity around four areas: goals, tasks, habits, and focus.",
      decisions: "I use reusable React components and TypeScript. The public landing page is assembled from separate sections, including a live focus timer preview.",
      architecture: ["Next.js App Router", "React landing sections", "Client-side focus timer", "Dashboard under development"],
      implementation: "I built the public landing page and its interactive focus preview. The preview maintains the countdown in component state and supports pausing and resetting.",
      result: "The landing page is complete. The dashboard and application features are still in development.",
    },
  },
  {
    slug: "screening-humanitaire", title: "Screening Humanitaire", category: "Administrative platform", status: "Private project", visual: "screening",
    description: "Responsive frontend for an administrative screening platform, with dashboards, data tables, filters, and user workflows.",
    role: "Frontend design and development", technologies: ["Next.js", "React", "Tailwind CSS"],
    caseStudy: {
      problem: "An administrative screening interface needs to make records easy to review and filter while keeping workflow steps clear.",
      solution: "I designed and built responsive dashboards, filtering interfaces, and data tables for the platform’s administrative workflows.",
      decisions: "I used Next.js, React, and Tailwind CSS to build the frontend.",
      architecture: ["Dashboard", "Data tables", "Filtering controls", "User workflows"],
      implementation: "I implemented the frontend layouts, data tables, filter controls, and the workflow steps shown in the interface.",
      result: "The frontend brings record review and filtering into the administrative dashboard.",
    },
  },
  {
    slug: "djezzy-offers", title: "Djezzy Offer Management", category: "ESI internship · Djezzy", status: "Team project", visual: "offers",
    description: "A Laravel application for managing telecom offers, regional availability, orders, and customer account approvals.",
    role: "Internship project co-developer", technologies: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap"],
    caseStudy: {
      problem: "Customers, resellers, and commercial staff need different views of the offer catalogue and order process.",
      solution: "The application provides separate client/reseller and commercial areas. The documented workflows cover offers, orders, claims, account validation, and notifications.",
      decisions: "The team used Laravel with MySQL and Blade templates. The project documents regional availability and the separate stages of account approval.",
      architecture: ["Client and reseller portal", "Commercial workspace", "Laravel application", "MySQL"],
      implementation: "I co-developed the project during an ESI internship at Djezzy. This summary describes the team’s documented application scope.",
      result: "The documented application supports offer management, multi-offer orders, regional availability, complaints, and customer account validation.",
    },
  },
  {
    slug: "sql-database", title: "Relational Database Project", category: "Academic project", status: "Coursework", visual: "database",
    description: "A relational database built in MySQL with tables and queries for searching, filtering, and organizing records.",
    role: "Database design and implementation", technologies: ["SQL", "MySQL"],
    caseStudy: {
      problem: "The academic project required organizing records so they could be searched and filtered with SQL.",
      solution: "I designed a relational database, created tables, managed the records, and wrote queries for common retrieval tasks.",
      decisions: "The database was implemented in MySQL. The diagram represents the query flow at a high level.",
      architecture: ["Relational tables", "MySQL", "SQL queries", "Filtered results"],
      implementation: "I created the tables and wrote the search, filtering, and organization queries.",
      result: "The completed database supports storing, retrieving, and organizing its records through SQL queries.",
    },
  },
  {
    slug: "refactoring-swarm", title: "Refactoring Swarm", category: "Team repository", status: "Public", visual: "refactoring",
    description: "A Python team project that coordinates code review and refactoring steps and records the outcome of each attempt.",
    role: "Python team contributor", technologies: ["Python"],
    github: "https://github.com/Leila-Serine/Refactoring-Swarm-Equipe-33",
    caseStudy: {
      problem: "Iterative refactoring needs a trace of what was examined, changed, and checked at each step.",
      solution: "The team repository organizes the work into audit, refactor, and review stages.",
      decisions: "The command-line tool can bound the number of iterations. The repository documents a structured log format for recording actions and outcomes.",
      architecture: ["Python CLI", "Audit", "Refactor", "Review", "Structured logs"],
      implementation: "My public commits add the initial orchestrator with logging and a minimal audit component. I also contributed evaluation logs.",
      result: "The public repository contains the CLI and the supporting logging documentation.",
    },
  },
];
