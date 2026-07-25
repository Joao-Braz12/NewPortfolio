/**
 * Selected work. Keep descriptions to one sentence — the repo is one click away
 * and does the explaining. `impact` is the receipt: what the project proves.
 */

const GH = "https://github.com/Joao-Braz12";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  /** One line on what this project proves. Optional — don't invent one. */
  impact?: string;
  stack: string[];
  repo: string;
  status: "live" | "shipped" | "archived";
  year: string;
};

export const projects: Project[] = [
  {
    id: "streamberry",
    title: "Streamberry",
    tagline: "REST API for films & TV",
    description:
      "A Spring Boot API for cataloguing movies and series, with real persistence and endpoints I tested by hand instead of hoped at.",
    impact: "Clean layered architecture — no logic in the wrong place.",
    stack: ["Java", "Spring Boot", "Maven", "PostgreSQL"],
    repo: `${GH}/Streamberry`,
    status: "shipped",
    year: "2024",
  },
  {
    id: "safety-manager",
    title: "Safety Manager",
    tagline: "Full-stack safety platform",
    description:
      "Tracks workplace incidents, equipment and compliance. Server-rendered and boxed up in Docker so deploys stay boring.",
    impact: "Type-safe end to end — Prisma models drive the UI.",
    stack: ["Next.js", "TypeScript", "Prisma", "Docker"],
    repo: `${GH}/safety-manager-next`,
    status: "shipped",
    year: "2025",
  },
  {
    id: "etheryana",
    title: "Etheryana",
    tagline: "Freelance client project",
    // TODO(João): swap in the real description, stack and repo link.
    description: "A freelance build shipped for a real client.",
    stack: [],
    repo: `${GH}/etheryana`,
    status: "shipped",
    year: "2026",
  },
  {
    id: "printf-f",
    title: "printf_f",
    tagline: "printf(), rebuilt from scratch",
    description:
      "Reimplemented C's printf with no standard-library helpers — every format specifier handled by hand, with clean code and careful memory management.",
    stack: ["C"],
    // TODO(João): confirm the real repo link and year.
    repo: `${GH}/printf_f`,
    status: "shipped",
    year: "2024",
  },
];
