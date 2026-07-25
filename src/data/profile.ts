/**
 * Identity + every platform you want cross-referenced.
 * Everything user-visible on the site is sourced from `src/data/*` — edit here,
 * never in the components.
 */

export const profile = {
  name: "João Pedro Braz",
  shortName: "João Braz",
  initials: "JB",
  role: "Backend Engineer",
  disciplines: ["Backend", "Java & Spring", "Full-stack"],
  status: { label: "Open to work", available: true },

  location: { city: "Almada", country: "Portugal", flag: "🇵🇹" },
  origin: { city: "São Paulo", country: "Brazil", flag: "🇧🇷" },

  tagline: "Backend-focused developer · Almada, Portugal",

  /** Two or three short paragraphs. Keep them human. */
  bio: [
    "I build the part of the product nobody photographs: data models, APIs, and the unglamorous plumbing that keeps an app from quietly falling over at 3am.",
    "Born in São Paulo, based in Almada. I came up through multimedia and web design, so I can take a project from a tidy interface all the way down to the database without losing the plot.",
    "Java and Spring are home turf. PostgreSQL and Docker keep me company most days, and I get a little friendlier with React and Next.js every week.",
  ],

  photo: "/headshot.jpg",
  photoAlt: "Portrait of João Pedro Braz",

  email: "joaobraz1204@gmail.com",
  cv: "/joao_braz_en_cv.pdf",

  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "C1" },
  ],

  /** "Cross reference your personal platforms" — these render as the link rail. */
  platforms: [
    { label: "GitHub", handle: "@Joao-Braz12", href: "https://github.com/Joao-Braz12", icon: "github" },
    { label: "LinkedIn", handle: "in/joao-braz12", href: "https://www.linkedin.com/in/joao-braz12/", icon: "linkedin" },
    { label: "Email", handle: "joaobraz1204@gmail.com", href: "mailto:joaobraz1204@gmail.com", icon: "mail" },
    { label: "CV", handle: "PDF · English", href: "/joao_braz_en_cv.pdf", icon: "file" },
  ],
} as const;

export type Platform = (typeof profile.platforms)[number];
