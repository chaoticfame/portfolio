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
  role: "Full-Stack Developer & Software Engineer",
  location: "Available for collaboration",
  headline:
    "Software Engineer building robust backend structures, desktop applications, and data-driven systems.",
  focus: "Focused on code integrity and scalable architectures.",
  narrative:
    "I treat academic work and repository builds as production-grade implementations — enforcing clean git workflows, relational data integrity, and zero-overhead client interfaces across every layer of the stack.",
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
    "I'm an upcoming third year and an aspiring full-stack developer and software engineer. I build desktop applications, full-stack web platforms, and data-driven systems — with a deep focus on backend logic and relational database architecture.",
    "These days I'm going deeper into cybersecurity, AI/ML infrastructure, and AI Engineering. I treat every academic build like production: clean git workflows, strict version control, and interfaces with zero overhead.",
    "I love turning rough ideas into structured systems that actually hold up under real use.",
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
    href: "https://www.linkedin.com/in/anton-demetrio-elago-b3a167201/",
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
  { value: "2+", label: "Yrs. Architecture" },
  { value: "Full-Stack", label: "Engineering" },
  { value: "Git", label: "Workflows" },
  { value: "10+", label: "Tech Proficiencies" },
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
    id: "kiroku",
    name: "Kiroku",
    category: "Manga Tracker Desktop App",
    year: "2025",
    role: "Solo full-stack desktop build",
    stack: ["Java Swing", "SQLite", "Git", "IntelliJ IDEA"],
    summary:
      "A desktop app that keeps manga reading progress organized and saved locally.",
    problem:
      "Readers following many ongoing manga series lose track of what they've read, and managing that in spreadsheets or from memory quickly becomes messy and unreliable.",
    solution:
      "I built a dedicated desktop application that keeps every series and its reading progress in one organized place. It stores data locally so the app stays fast and works without an internet connection.",
    features: [
      "Track series and reading progress in one place",
      "Local data that persists between sessions",
      "Structured relational data model built on SQLite",
      "Responsive, lightweight desktop interface",
      "Clean, version-controlled codebase",
    ],
    repo: "https://github.com/chaoticfame",
  },
  {
    id: "jojos-bizarre-coffee",
    name: "JoJo's Bizarre Coffee",
    category: "Full-Stack Web Platform",
    year: "2025",
    role: "Solo full-stack build",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    summary:
      "An online storefront where customers can browse a coffee shop's products and services.",
    problem:
      "A coffee shop needs an online storefront where customers can browse products, learn about the business, and interact with its services.",
    solution:
      "I built a full-stack coffee shop web platform that gives customers a dynamic online experience, connecting the website, server-side logic, and database so content stays interactive and up to date.",
    features: [
      "Product browsing and management",
      "User sessions and authentication",
      "Structured MySQL database for products and user data",
      "Dynamic, server-rendered pages",
      "Interactive, responsive user interface",
    ],
    repo: "https://github.com/chaoticfame",
  },
  {
    id: "hello-sage",
    name: "Hello Sage",
    category: "Academic Repository Ecosystem",
    year: "2024",
    role: "Repository curation & version control",
    stack: ["Git", "GitHub Ecosystem", "Markdown", "Core Programming"],
    summary:
      "A structured, well-documented home for academic work and coursework code.",
    problem:
      "Academic coursework and code often live in scattered files, making it hard to track progress, collaborate, or show a clear history of work.",
    solution:
      "I organized academic work into a well-structured, documented repository using professional version-control practices, so the work is easy to navigate, review, and build on.",
    features: [
      "Structured repository organization",
      "Disciplined Git version control and branch separation",
      "Clear Markdown documentation",
      "Readable, semantically organized code",
    ],
    repo: "https://github.com/chaoticfame",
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
    items: ["Java", "Python", "C++", "C"],
  },
  {
    index: "B",
    title: "Web & Backend",
    items: ["PHP", "JavaScript", "HTML", "CSS", "RESTful Architectures"],
  },
  {
    index: "C",
    title: "Database & Storage",
    items: ["MySQL", "SQLite", "Relational Database Modeling"],
  },
  {
    index: "D",
    title: "Developer Workflows",
    items: [
      "Git",
      "GitHub",
      "IntelliJ IDEA",
      "Automated Debugging",
      "Virtual Machines (openSUSE Linux)",
    ],
  },
  {
    index: "E",
    title: "Core Focus Areas",
    items: [
      "Cybersecurity Protocols",
      "Threat Mitigation",
      "AI / ML Infrastructure",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  GITHUB FOOTPRINT — mock activity board                                    */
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
    name: "kiroku",
    description: "Java Swing manga tracker with a local SQLite persistence layer.",
    language: "Java",
    languageColor: "#b07219",
    stars: 12,
    forks: 3,
    updated: "2 days ago",
  },
  {
    name: "jojos-bizarre-coffee",
    description: "Full-stack PHP + MySQL e-commerce platform with session management.",
    language: "PHP",
    languageColor: "#4F5D95",
    stars: 9,
    forks: 2,
    updated: "1 week ago",
  },
  {
    name: "hello-sage",
    description: "Curated academic repository ecosystem with strict version control.",
    language: "Markdown",
    languageColor: "#083fa1",
    stars: 6,
    forks: 1,
    updated: "3 weeks ago",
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
    hash: "a3f9c21",
    message: "feat(db): add indexed lookup for tracker entries",
    branch: "main",
    time: "12h",
  },
  {
    hash: "7e1b4d0",
    message: "refactor(ui): extract reusable panel primitives",
    branch: "feature/ui-pass",
    time: "1d",
  },
  {
    hash: "c0d52 af",
    message: "fix(auth): patch session state race condition",
    branch: "hotfix/session",
    time: "3d",
  },
  {
    hash: "9b820e4",
    message: "chore(repo): enforce semantic branch separation",
    branch: "main",
    time: "5d",
  },
];

export const contributionStats = [
  { label: "Commits / yr", value: "480+" },
  { label: "Active Repos", value: "12" },
  { label: "Longest Streak", value: "31d" },
  { label: "Pull Requests", value: "60+" },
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
