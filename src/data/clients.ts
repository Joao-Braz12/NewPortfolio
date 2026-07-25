/**
 * "Internships" (kind: role) and "Freelance" (kind: paid) — the two groups
 * rendered by `Clients.tsx`.
 *
 * `logo` is optional. Drop a clean SVG in `public/logos/` and point at it
 * (e.g. "/logos/istec.svg") and it replaces the generated monogram mark.
 * Until then every entry renders as a consistent typographic monogram, which
 * looks deliberate instead of like a missing image.
 */

export type ClientKind = "paid" | "role" | "pro-bono" | "education";

export type Client = {
  id: string;
  name: string;
  /** Shown under the name in the grid. One line, no fluff. */
  what: string;
  kind: ClientKind;
  year: string;
  /** Monogram override. Defaults to the first letters of `name`. */
  mark?: string;
  /** Hue 0-360 for the generated monogram tile. Keep them spread apart. */
  hue: number;
  logo?: string;
  href?: string;
};

export const clientKindLabel: Record<ClientKind, string> = {
  paid: "Paid",
  role: "Role",
  "pro-bono": "Pro bono",
  education: "Education",
};

export const clients: Client[] = [
  {
    id: "iseclisboa",
    name: "IsecLisboa",
    what: "Web dev intern — built the campus Student Mental Health Program site",
    kind: "role",
    year: "2025",
    hue: 68,
  },
  {
    id: "simbiose",
    name: "Simbiose",
    what: "Drupal 9 builds — custom page templates and CSS",
    kind: "role",
    year: "2022",
    hue: 152,
  },
  {
    id: "cardeal",
    name: "Cardeal Waterproofing",
    what: "Hand-coded landing page built to turn visitors into phone calls",
    kind: "paid",
    year: "2024",
    hue: 8,
    href: "https://github.com/Joao-Braz12/Cardeal-waterproofing",
  },
  {
    id: "etheryana",
    name: "Etheryana",
    // TODO(João): confirm the real one-liner and repo link for this one.
    what: "Freelance build for a real client",
    kind: "paid",
    year: "2026",
    hue: 300,
  },
];
