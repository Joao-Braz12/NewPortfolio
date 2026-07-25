import { projects } from "@/data/projects";
import { Section } from "./primitives/Section";
import { RevealChild, RevealGroup } from "./primitives/Reveal";
import { ArrowUpRight, Github } from "./primitives/Icons";

export function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      action={
        <a
          href="https://github.com/Joao-Braz12"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-[0.78rem] text-muted transition-colors hover:text-ink"
        >
          <Github className="h-3.5 w-3.5" />
          All repos
          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      }
    >
      <RevealGroup className="grid gap-2 sm:grid-cols-2" stagger={0.06}>
        {projects.map((p) => (
          <RevealChild key={p.id}>
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover group flex h-full flex-col p-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[0.98rem] font-semibold tracking-tight">
                  {p.title}
                </h3>
                <span className="flex shrink-0 items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-faint">
                  {p.status === "live" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-olive" />
                  )}
                  {p.status} · {p.year}
                </span>
              </div>

              <p className="mt-0.5 text-[0.74rem] text-faint">{p.tagline}</p>

              <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
                {p.description}
              </p>

              {p.impact && (
                <p className="mt-2 flex gap-2 text-[0.78rem] leading-snug text-olive">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current"
                  />
                  {p.impact}
                </p>
              )}

              <ul className="mt-3 flex flex-wrap gap-1">
                {p.stack.map((s) => (
                  <li key={s} className="chip py-0.5 text-[0.66rem]">
                    {s}
                  </li>
                ))}
              </ul>

              <ArrowUpRight className="mt-3 h-4 w-4 self-end text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </a>
          </RevealChild>
        ))}
      </RevealGroup>
    </Section>
  );
}
