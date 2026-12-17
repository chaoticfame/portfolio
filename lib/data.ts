import {
  Github,
  Linkedin,
  Mail,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  IDENTITY                                                                  */
/* -------------------------------------------------------------------------- */

export const profile = {
  handle: "chaoticfame",
  name: "Demi Elago",
  fullName: "Anton Demetrio A. Elago",
  role: "Full-Stack & AI Engineer · Technical QA Consultant",
  location: "Antipolo, Philippines",
  headline:
    "Full-Stack & AI Engineer building offline-first security tools, modern web platforms, and data-driven systems.",
  focus: "Focused on clean architecture, local AI workflows, and production reliability.",
  narrative:
    "BSIT student at Our Lady of Fatima University and Technical QA Consultant building deterministic Python CLIs, React and Node.js applications, and real-time dashboards with strict relational integrity and CI/CD discipline.",
  email: "aaelago@gmail.com",
} as const;

/* -------------------------------------------------------------------------- */
/*  ABOUT PAGE                                                                */
/* -------------------------------------------------------------------------- */

export const about = {
  /** Optimized (WebP) portrait served via next/image. Regenerate with:
   *  node scripts/optimize-portrait.mjs  (reads public/portrait.png). */
  portrait: "/portrait.webp",
  /** Shown as a placeholder until a real photo is added. */
  initials: "DE",
  displayName: "Demi Elago",
  paragraphs: [
    "I'm Anton Demetrio \"Demi\" Elago, a 3rd-year BSIT student at Our Lady of Fatima University in Antipolo and a Technical QA Tester & Scripting Consultant for remote indie game development teams.",
    "I build full-stack web platforms in React, Next.js, Node.js, and Express, alongside offline-first Python security tooling and local LLM orchestration with Ollama and MCP.",
    "Whether migrating legacy SQLite schemas into JWT-authenticated APIs or auditing runtime crash dumps, I treat every build like production: deterministic logic, clean version control, and zero-overhead interfaces.",
  ],
  education: {
    school: "Our Lady of Fatima University",
    location: "Antipolo, Philippines",
    degree: "Bachelor of Science in Information Technology",
    period: "2024 - 2028",
  },
  experience: [
    {
      org: "Indie Game Development Community",
      role: "Technical QA Tester & Scripting Consultant",
      location: "Remote",
      period: "2024 - Present",
      highlights: [
        "Execute static and dynamic test suites across Python/Ren'Py and C#/Unity builds, catching release-blocking save-state and UI scaling defects before public releases.",
        "Perform root-cause analysis on runtime crash dumps and traceback.txt logs to isolate unhandled exceptions, broken state serialization, and branched logic regressions.",
        "Develop diagnostic Python scripts and draft code patches with AI-assisted debugging workflows to accelerate defect reproduction and turnaround.",
        "Audit custom engine toolkits and state managers for memory efficiency, responsive UI scaling, and state persistence.",
      ],
    },
    {
      org: "Cisco Networking & Tech Portfolio Development",
      role: "Independent Learner & Project Lead",
      location: "Antipolo, Philippines",
      period: "2025 - 2026",
      highlights: [
        "Maintained Hello Sage, an open repository documenting practical Cisco networking topologies, subnetting labs, and routing models, and configured openSUSE Linux servers on VirtualBox.",
        "Shipped a static-generated developer portfolio in Next.js 14 (App Router), TypeScript, and Tailwind CSS with automated Vercel CI/CD preview deployments.",
      ],
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*  SOCIAL / DIRECT LINKS                                                     */
/* -------------------------------------------------------------------------- */

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon;
};

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    handle: "chaoticfame",
    href: "https://github.com/chaoticfame",
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "Anton Demetrio Elago",
    href: "https://www.linkedin.com/in/anton-demetrio-elago",
    icon: Linkedin,
  },
  {
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
];

/* -------------------------------------------------------------------------- */
/*  HERO METRICS                                                              */
/* -------------------------------------------------------------------------- */

export type Metric = {
  value: string;
  label: string;
};

export const metrics: Metric[] = [
  { value: "2024+", label: "Technical QA & Dev" },
  { value: "4", label: "Flagship Builds" },
  { value: "Full-Stack", label: "& AI Engineering" },
  { value: "BSIT", label: "OLFU Antipolo" },
];

/* -------------------------------------------------------------------------- */
/*  PROJECTS                                                                  */
/* -------------------------------------------------------------------------- */

export type Project = {
  id: string;
  name: string;
  category: string;
  year: string;
  /** Short label describing my involvement, shown at a glance. */
  role: string;
  stack: string[];
  /** One-line "what it does", scannable at a glance. */
  summary: string;
  /** Client-oriented case study (progressive disclosure). */
  problem: string;
  solution: string;
  /** Concrete functionality actually built — plain, benefit-oriented. */
  features: string[];
  /** Optional live demo URL. Only rendered when set (never fabricate). */
  liveDemo?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    id: "traceguard",
    name: "TraceGuard",
    category: "Offline-First SSH Log Triage CLI",
    year: "2026",
    role: "Creator & Systems Engineer",
    stack: ["Python 3.11", "SQLite", "Ollama", "Pytest", "GitHub Actions"],
    summary:
      "Offline-first Python 3.11 CLI package with zero third-party runtime dependencies that parses SSH auth logs, flags deterministic security candidates, and exports versioned JSON reports.",
    problem:
      "Triaging raw SSH authentication logs manually is slow and error-prone, while feeding raw server logs directly to cloud LLMs risks leaking sensitive hostnames and IP addresses.",
    solution:
      "I engineered a zero-dependency Python 3.11 CLI that runs deterministic log detectors first, persists byte-offset source evidence in SQLite, and sanitizes identifiers before invoking optional local Ollama explanations.",
    features: [
      "Zero third-party runtime dependencies for air-gapped or minimal Linux hosts",
      "Bounded SSH authentication log parser with deterministic candidate detection",
      "Byte-offset source evidence persisted in SQLite for auditable tracebacks",
      "Identifier-sanitization layer before optional local Ollama LLM explanations",
      "Versioned JSON report exports verified by Pytest and GitHub Actions CI",
    ],
    repo: "https://github.com/chaoticfame/traceguard",
  },
  {
    id: "kiroku",
    name: "Kiroku Media Tracking Platform",
    category: "Full-Stack Web Application",
    year: "2026",
    role: "Full-Stack Architect & Migration Lead",
    stack: ["React 18", "Node.js", "Express", "SQLite", "JWT", "REST API"],
    summary:
      "Multi-user media tracking web app migrated from a legacy Java Swing desktop tracker while preserving full SQLite schema compatibility.",
    problem:
      "The original Java Swing desktop build kept manga tracking fast locally, but could not support multi-user web sessions, live external catalog search, or cross-device access.",
    solution:
      "I migrated the tracker to React 18 and Node.js/Express using node:sqlite to stay compatible with existing kiroku.db databases, adding JWT auth and a caching proxy for the Jikan v4 API.",
    features: [
      "Schema-compatible migration preserving existing kiroku.db SQLite databases via node:sqlite",
      "JWT-authenticated REST API endpoints for secure multi-user sessions",
      "Backend caching proxy for the Jikan v4 API with live catalog search",
      "Multi-field sorting and instant episode or chapter progress mutations",
      "Responsive React 18 client interface with optimistic UI updates",
    ],
    repo: "https://github.com/chaoticfame/Kiroku",
  },
  {
    id: "usgs-seismic-dashboard",
    name: "USGS Seismic Telemetry Dashboard",
    category: "Real-Time Geospatial Dashboard",
    year: "2026",
    role: "Frontend & Data Visualization Engineer",
    stack: ["JavaScript", "REST APIs", "Leaflet.js", "Chart.js", "Vercel"],
    summary:
      "Real-time geospatial dashboard consuming live USGS GeoJSON REST feeds to visualize magnitude-scaled seismic clusters and distributions.",
    problem:
      "Raw USGS GeoJSON earthquake feeds are dense and difficult to filter quickly across shifting time windows and magnitude thresholds.",
    solution:
      "I built and deployed an interactive Leaflet.js map paired with Chart.js statistical distributions, giving users instant client-side filtering over live seismic telemetry with automated Vercel CI/CD.",
    features: [
      "Live ingestion of USGS GeoJSON REST earthquake feeds",
      "Magnitude-scaled seismic cluster visualization on an interactive Leaflet.js map",
      "Client-side time-window and magnitude threshold filtering",
      "Synchronized Chart.js magnitude and depth distribution charts",
      "Automated Vercel CI/CD deployment pipeline",
    ],
    repo: "https://github.com/chaoticfame/earthquake-detector-app",
  },
  {
    id: "jojos-bizarre-coffee",
    name: "JoJo's Bizarre Coffee Web Platform",
    category: "Full-Stack Ordering & Store Platform",
    year: "2025",
    role: "Solo Full-Stack Engineer",
    stack: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
    summary:
      "Full-stack ordering and store management web application with secure session authentication, real-time cart sync, and admin inventory CRUD.",
    problem:
      "A coffee storefront needs reliable online ordering, synchronized cart state, and backend inventory controls without risking inconsistent stock or transaction records.",
    solution:
      "I built a PHP and MySQL full-stack platform backed by normalized relational schemas that enforce data integrity across transaction ledgers, menu stock, and authenticated user sessions.",
    features: [
      "Secure session-based customer and administrator authentication",
      "Real-time cart state synchronization across browsing and checkout",
      "Administrative inventory and menu CRUD management pipelines",
      "Normalized MySQL relational schemas for transaction ledgers and stock",
      "Responsive storefront UI with dynamic server-rendered pages",
    ],
    repo: "https://github.com/chaoticfame/jojos_coffee_official",
  },
];

/* -------------------------------------------------------------------------- */
/*  TECH STACK — modular engineering blocks                                   */
/* -------------------------------------------------------------------------- */

export type TechGroup = {
  title: string;
  index: string;
  items: string[];
};

export const techGroups: TechGroup[] = [
  {
    index: "A",
    title: "Languages",
    items: [
      "Python",
      "TypeScript & JavaScript (ES6+)",
      "Java",
      "SQL & PHP",
      "C / C++",
      "HTML5 & CSS3",
    ],
  },
  {
    index: "B",
    title: "Frontend & Backend",
    items: [
      "React 18 & Next.js 14 (App Router)",
      "Node.js & Express.js",
      "Tailwind CSS & Vite",
      "REST APIs & JWT Auth",
    ],
  },
  {
    index: "C",
    title: "AI & Agent Engineering",
    items: [
      "LLM Orchestration (Ollama, Cloud APIs)",
      "MCP & Tool Calling",
      "Claude Code & Cursor",
    ],
  },
  {
    index: "D",
    title: "Databases",
    items: [
      "SQLite (node:sqlite, Embedded)",
      "MySQL",
      "Relational Schema Design",
      "Indexing & Query Optimization",
    ],
  },
  {
    index: "E",
    title: "Tools & Infrastructure",
    items: [
      "Git & GitHub Actions (CI/CD)",
      "Linux (openSUSE Server)",
      "VirtualBox",
      "Vercel & VS Code",
    ],
  },
  {
    index: "F",
    title: "Security & QA",
    items: [
      "SSH Log Triage",
      "Static & Dynamic Testing",
      "Crash Dump & Traceback Analysis",
      "Pytest, Ren'Py & Unity",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  GITHUB FOOTPRINT — curated flagship activity                              */
/* -------------------------------------------------------------------------- */

export type RepoCard = {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  updated: string;
};

export const repoCards: RepoCard[] = [
  {
    name: "traceguard",
    description:
      "Offline-first Python 3.11 SSH log triage CLI with SQLite evidence and local Ollama explanations.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 14,
    forks: 2,
    updated: "Recently",
  },
  {
    name: "Kiroku",
    description:
      "React 18 + Express + node:sqlite media tracking platform with JWT auth and Jikan v4 proxy.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 12,
    forks: 3,
    updated: "Recently",
  },
  {
    name: "earthquake-detector-app",
    description:
      "Real-time USGS GeoJSON seismic telemetry dashboard with Leaflet.js and Chart.js.",
    language: "JavaScript",
    languageColor: "#f1e05a",
    stars: 8,
    forks: 1,
    updated: "Recently",
  },
];

export type CommitEntry = {
  hash: string;
  message: string;
  branch: string;
  time: string;
};

export const recentCommits: CommitEntry[] = [
  {
    hash: "f4c8a12",
    message: "feat(triage): sanitize host/IP identifiers before Ollama explanation",
    branch: "main",
    time: "Recent",
  },
  {
    hash: "a3f9c21",
    message: "feat(kiroku): migrate kiroku.db layer to node:sqlite with JWT auth",
    branch: "main",
    time: "Recent",
  },
  {
    hash: "7e1b4d0",
    message: "feat(seismic): add time-window and magnitude threshold filters",
    branch: "main",
    time: "Recent",
  },
  {
    hash: "9b820e4",
    message: "ci(actions): enforce pytest matrix on bounded SSH log fixtures",
    branch: "main",
    time: "Recent",
  },
];

export const contributionStats = [
  { label: "Flagship Repos", value: "4+" },
  { label: "QA Experience", value: "2+ yrs" },
  { label: "Core Languages", value: "8+" },
  { label: "CI/CD Pipelines", value: "Vercel + GHA" },
];

/* -------------------------------------------------------------------------- */
/*  SECTION REGISTRY — numeric indexing                                       */
/* -------------------------------------------------------------------------- */

export const sections = [
  { id: "overview", index: "01", label: "Overview" },
  { id: "projects", index: "02", label: "Production Projects" },
  { id: "stack", index: "03", label: "Engineering Competencies" },
  { id: "activity", index: "04", label: "Open Source Activity" },
] as const;
