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
  screenshots?: { src: string; alt: string; caption?: string }[];
  mediaNote?: string;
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
    slug: "mizan", title: "Mizān", category: "Multilingual documentary AI", status: "MVP · Dec 2026", visual: "database",
    description: "A source-grounded Zakat research assistant combining retrieval-augmented generation, multilingual interactions and a live 3D visual identity.",
    role: "Product design and full-stack development",
    technologies: ["Next.js", "TypeScript", "Three.js", "Python", "FastAPI", "ChromaDB"],
    github: "https://github.com/Leila-Serine/mizan-public",
    previewImage: { src: "https://raw.githubusercontent.com/Leila-Serine/mizan-public/v1.0.0/docs/media/mizan-demo-thumbnail.png", alt: "Mizān's green and ivory landing presentation with its animated jade sculpture" },
    mediaNote: "Documentary MVP. The full corpus and vector database remain private pending rights clearance.",
    caseStudy: {
      problem: "Exploring Zakat across technical reference works and multiple languages can make it difficult to trace an answer back to its source.",
      solution: "A multilingual assistant retrieves relevant passages, generates a documentary response, and identifies the source and PDF page. French, English and Arabic are supported, including right-to-left reading.",
      decisions: "I designed the identity around balance, clarity and a jade 3D sculpture. Retrieval uses multilingual E5 embeddings and ChromaDB; source-aware selection and citation checks reduce unsupported attribution.",
      architecture: ["PDF extraction and OCR", "2,545 indexed passages from seven reference documents", "Multilingual E5 embeddings and ChromaDB", "FastAPI retrieval and generation through OpenRouter", "Next.js interface with Three.js and Motion"],
      implementation: "I prepared the documentary corpus, built the RAG pipeline and API, developed the multilingual interface, and documented the product through a recorded demonstration and installation guide.",
      challenges: "Retrieval quality varied by language and source, while generated responses could misattribute secondary discussions to primary standards. I introduced source-aware retrieval and targeted comparison checks.",
      result: "In the December 2026 development evaluation, all 12 requests returned valid API contracts and 9 passed the automatic checks. Five of six expected passages appeared in the first five results of the full-corpus search.",
      lessons: "Technical evaluation is not religious validation. Expert review, authorized access to the source documents and secure deployment remain necessary before any public service.",
    },
  },
  {
    slug: "wythin", title: "Wythin", category: "Personal project", status: "In progress", visual: "wythin",
    description: "A productivity web app designed to bring goals, tasks, habits, and focus sessions into one workspace.",
    role: "Designer and frontend developer", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Leila-Serine/wythin",
    previewImage: { src: "/wythin-landing.jpg", alt: "Wythin’s public landing page with its lavender hero and dashboard preview" },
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
    role: "Frontend design and development", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    previewImage: { src: "/projects/screening-login.webp", alt: "Screening Humanitaire administrator sign-in page with empty fields" },
    mediaNote: "Due to confidentiality requirements, only the login interface is publicly displayed.",
    caseStudy: {
      problem: "The project needed a clear, responsive interface for a humanitarian compliance platform.",
      solution: "I translated the functional requirements into user-centred interfaces.",
      decisions: "I used Next.js, React, and Tailwind CSS to build the frontend.",
      architecture: [],
      implementation: "I designed and implemented the responsive frontend and coordinated with backend and AI developers.",
      result: "The sign-in screen illustrates the project’s visual identity.",
    },
  },
  {
    slug: "djezzy-offers", title: "Djezzy Offer Management", category: "ESI internship · Djezzy", status: "Team project", visual: "offers",
    description: "A Laravel application for managing telecom offers, regional availability, orders, and customer account approvals.",
    role: "Internship project co-developer", technologies: ["Laravel", "PHP", "MySQL", "Blade", "Bootstrap"],
    previewImage: { src: "/projects/djezzy-home.webp", alt: "Djezzy Offer Management public landing page" },
    screenshots: [
      { src: "/projects/djezzy-catalog.webp", alt: "Djezzy offer catalogue with filters for category, price and availability", caption: "Offer catalogue and filters" },
      { src: "/projects/djezzy-stock.webp", alt: "Commercial interface for creating an offer and assigning regional stock", caption: "Offer creation and regional stock" },
      { src: "/projects/djezzy-order.webp", alt: "Customer order tracking interface with status and invoice summary", caption: "Order tracking" },
      { src: "/projects/djezzy-validation.webp", alt: "Commercial interface for reviewing shop documentation", caption: "Shop validation" },
    ],
    caseStudy: {
      problem: "Customers, resellers, and commercial staff need different views of the offer catalogue and order process.",
      solution: "The application provides separate client/reseller and commercial areas. The documented workflows cover offers, orders, claims, account validation, and notifications.",
      decisions: "The team used Laravel with MySQL and Blade templates. The project documents regional availability and the separate stages of account approval.",
      architecture: ["Client and reseller portal", "Commercial workspace", "Laravel application", "MySQL"],
      implementation: "I co-developed the application during my ESI internship. I modelled workflows in UML, designed interfaces for customers and commercial staff, contributed to order management and regional inventory, and helped write automated tests.",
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
      decisions: "I used MySQL and wrote SQL queries for record retrieval and filtering.",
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
