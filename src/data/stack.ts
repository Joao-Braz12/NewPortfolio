/** Tech stack, filterable by category (the reference site's pattern). */

export type StackCategory =
  | "Languages"
  | "Backend"
  | "Frontend"
  | "Database"
  | "DevOps"
  | "Tools";

export type Tech = { name: string; category: StackCategory; core?: boolean };

export const stackCategories: StackCategory[] = [
  "Languages",
  "Backend",
  "Frontend",
  "Database",
  "DevOps",
  "Tools",
];

export const stack: Tech[] = [
  { name: "Java", category: "Languages", core: true },
  { name: "TypeScript", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "C#", category: "Languages" },
  { name: "C", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "SQL", category: "Languages" },

  { name: "Spring Boot", category: "Backend", core: true },
  { name: "Spring", category: "Backend", core: true },
  { name: "REST APIs", category: "Backend", core: true },
  { name: "Maven", category: "Backend" },
  { name: "Prisma", category: "Backend" },

  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "Motion", category: "Frontend" },

  { name: "PostgreSQL", category: "Database", core: true },
  { name: "MySQL", category: "Database" },

  { name: "Docker", category: "DevOps", core: true },
  { name: "Kubernetes", category: "DevOps" },
  { name: "AWS", category: "DevOps" },
  { name: "Git", category: "DevOps" },
  { name: "Vercel", category: "DevOps" },
  { name: "CI/CD", category: "DevOps" },
  { name: "Linux", category: "DevOps" },

  { name: "IntelliJ IDEA", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Postman", category: "Tools" },
  { name: "Swagger / OpenAPI", category: "Tools" },
  { name: "Figma", category: "Tools" },
  { name: "WordPress", category: "Tools" },
  { name: "Drupal", category: "Tools" },
];

/** Marquee strip under the hero — keep it to the headline tools. */
export const marqueeTech = stack.filter((t) => t.core).map((t) => t.name);
