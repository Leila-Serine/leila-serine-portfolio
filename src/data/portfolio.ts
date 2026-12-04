export type Interest = { id: string; label: string; type: "Education" | "Interest" | "Skill"; description: string; tools: string[]; projects: string[] };

export const portfolio = {
  name: "Bourguig Leila Sérine",
  givenName: "Leila Sérine",
  familyName: "Bourguig",
  displayName: "Leila Sérine",
  role: "Computer science student",
  positioning: "Frontend web developer",
  academicYear: "Fourth-year computer science student",
  school: "École Nationale Supérieure d’Informatique",
  schoolShort: "ESI",
  location: "Algiers, Algeria",
  description: "Bourguig Leila Sérine is a fourth-year computer science student at ESI Algiers and a frontend web developer working with React, Next.js, TypeScript, and Tailwind CSS.",
  introduction: "I build responsive web interfaces and study computer science at ESI Algiers. My work ranges from a personal productivity dashboard to administrative screening workflows.",
  about: [
    "Frontend development is where I’ve been putting my ESI studies to work. In Screening Humanitaire, that meant designing dashboards, tables, and filters around the day-to-day workflow of an administrative screening platform.",
    "Wythin gives me a different design problem: making tasks, habits, goals, and focus time feel at home in a single workspace. I’m building it with React and Next.js, one reusable interface at a time.",
    "I’m looking to contribute to real software projects and grow as a developer in a collaborative team.",
  ],
  interests: [
    { id: "interfaces", label: "Frontend", type: "Skill", tools: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"], description: "Responsive dashboards, reusable components, and interfaces for real administrative workflows.", projects: ["wythin", "screening-humanitaire"] },
    { id: "languages", label: "Programming", type: "Skill", tools: ["TypeScript", "JavaScript", "Python"], description: "I use TypeScript for Wythin and contributed Python code to Refactoring Swarm. JavaScript is also part of my toolkit.", projects: ["wythin", "refactoring-swarm"] },
    { id: "data", label: "Relational data", type: "Skill", tools: ["SQL", "MySQL"], description: "I designed tables and wrote queries to search, filter, and organize records in an academic database project.", projects: ["sql-database", "djezzy-offers"] },
    { id: "workflow", label: "Developer tools", type: "Skill", tools: ["Git", "GitHub", "Node.js basics"], description: "Git and GitHub are part of my development workflow. My Node.js knowledge is foundational.", projects: ["wythin"] },
    { id: "design", label: "Interface design", type: "Skill", tools: ["Figma", "Wireframing", "Prototyping", "UML"], description: "I translate workflow requirements into interface designs and model how people move through them.", projects: ["screening-humanitaire", "djezzy-offers"] },
  ] as Interest[],
  languages: [{ name: "Arabic", level: "Native" }, { name: "English", level: "Advanced" }, { name: "French", level: "Advanced" }, { name: "Spanish", level: "Basic" }],
  personalInterests: ["Reading", "Fitness"],
  collaboration: ["Team coordination", "Teamwork", "Communication", "Problem-solving"],
  education: [
    { title: "École Nationale Supérieure d’Informatique", period: "2023–present", detail: "Fourth-year computer science engineering student, specializing in Information Systems and Technologies. Ranked 51st of 279 students. Expected graduation in 2028." },
    { title: "Scientific Baccalaureate", period: "2023", detail: "Graduated with highest honours (Mention Très Bien)." },
  ],
  experience: [
    { title: "Software engineering intern · Djezzy", period: "Sep–Nov 2026", detail: "Co-designed and developed a Laravel and MySQL platform for telecom offers. Modelled business processes in UML and contributed to order management, regional inventory, and automated testing.", project: "djezzy-offers" },
    { title: "Frontend development intern · Thynk-Tech-DZ", period: "Jun–Oct 2026", detail: "Designed and built responsive administrative interfaces for humanitarian compliance screening and collaborated with backend and AI developers.", project: "screening-humanitaire" },
  ],
  // Set the résumé path after a public version has been approved.
  github: "https://github.com/Leila-Serine",
  linkedin: "https://www.linkedin.com/in/leila-s%C3%A9rine-bourguig-79b953349",
  resume: null as string | null,
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
] as const;
