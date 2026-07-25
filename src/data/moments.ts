/**
 * "Your proudest moments."
 *
 * Not a job list — things that were hard at the time. Keep it to three: a long
 * list of highlights stops reading like highlights. `why` is the part people
 * remember, so it earns its line.
 */

export type Moment = {
  id: string;
  year: string;
  title: string;
  /** Why it mattered / why it was hard. One or two sentences, no more. */
  why: string;
  /** Optional big number pulled out of the story. */
  stat?: { value: string; label: string };
  accent: "olive" | "sand" | "maroon";
};

export const moments: Moment[] = [
  {
    id: "thesis",
    year: "2025",
    title: "Finished my degree at 17/20",
    why: "I started that course as a designer who could barely write a for-loop. I finished it writing the backend for my own project.",
    stat: { value: "17/20", label: "Final grade" },
    accent: "olive",
  },
  {
    id: "production",
    year: "2025",
    title: "Put a Next.js app into production",
    why: "First time my code had users who never met me and couldn't ask what a 500 meant. It had to just work.",
    stat: { value: "Live", label: "Still running" },
    accent: "maroon",
  },
  {
    id: "first-invoice",
    year: "2026",
    title: "Got paid to write code",
    why: "The moment this stopped being a hobby. Someone weighed my work against their money and chose it.",
    stat: { value: "01", label: "First client" },
    accent: "sand",
  },
  {
    id: "printf",
    // TODO(João): confirm the actual year this was built.
    year: "2024",
    title: "Wrote printf() from scratch",
    why: "No standard-library shortcuts — every format specifier and every allocation done by hand. Clean code and memory management were the whole point.",
    stat: { value: "0", label: "Libraries used" },
    accent: "olive",
  },
  // TODO(João): the best entries are the ones you'd tell a friend about, not the
  // ones that look good on a CV. Swap any of these for something better.
];
