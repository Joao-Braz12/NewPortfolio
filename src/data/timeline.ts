/** Education & experience, newest first. */

export type TimelineEntry = {
  when: string;
  role: string;
  org: string;
  place?: string;
  note?: string;
  kind: "edu" | "work";
  current?: boolean;
};

export const timeline: TimelineEntry[] = [
  {
    when: "Oct 2025 → now",
    role: "Degree in Software Engineering",
    org: "ISTEC",
    place: "Lisboa, PT",
    note: "Going deep on systems, data structures and software architecture.",
    kind: "edu",
    current: true,
  },
  {
    when: "Mar – Jun 2025",
    role: "Web Developer Intern",
    org: "ISEC",
    place: "Lisboa, PT",
    note: "Designed and built a site for the campus Student Mental Health Program — Figma, HTML, CSS, JavaScript.",
    kind: "work",
  },
  {
    when: "2023 – 2025",
    role: "Multimedia Product Development",
    org: "ISTEC",
    place: "Lisboa, PT",
    note: "Final grade 17/20 · thesis “Shuffling”.",
    kind: "edu",
  },
  {
    when: "2023 – 2025",
    role: "Software Engineer",
    org: "42 Lisboa",
    place: "Lisboa, PT",
    note: "Peer-to-peer learning program — low-level programming and problem solving, deep in Git, the Unix shell and C.",
    kind: "edu",
  },
  {
    when: "2022 – 2023",
    role: "Web Design",
    org: "iEFP",
    place: "Almada, PT",
    note: "The formal start — HTML, CSS, and the habit of finishing things.",
    kind: "edu",
  },
  {
    when: "2022",
    role: "Web Designer",
    org: "Simbiose",
    place: "PT",
    note: "Built Drupal 9 sites — custom page templates and CSS.",
    kind: "work",
  },
  {
    when: "2018 – 2022",
    role: "IT Systems Management & Programming",
    org: "Esc. Sec. Cacilhas-Tejo",
    place: "Almada, PT",
    note: "Where the first line of code happened.",
    kind: "edu",
  },
];
