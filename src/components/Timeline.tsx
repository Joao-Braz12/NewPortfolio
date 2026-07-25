import { timeline } from "@/data/timeline";
import { Section } from "./primitives/Section";
import { Reveal } from "./primitives/Reveal";

export function Timeline() {
  return (
    <Section id="timeline" title="Education and experience">
      <ol className="relative">
        <span aria-hidden="true" className="absolute left-[4px] top-2 bottom-2 w-px bg-line" />
        {timeline.map((e, i) => (
          <Reveal
            key={`${e.org}-${e.when}`}
            as="li"
            direction="left"
            delay={i * 0.04}
            className="relative pb-4 pl-6 last:pb-0"
          >
            <span
              aria-hidden="true"
              className={`absolute left-0 top-[7px] grid h-[9px] w-[9px] place-items-center rounded-full border-2 ${
                e.current
                  ? "border-olive bg-olive"
                  : e.kind === "work"
                    ? "border-maroon bg-bg"
                    : "border-line-strong bg-bg"
              }`}
            >
              {e.current && (
                <span className="ping-ring absolute h-full w-full rounded-full bg-olive" />
              )}
            </span>

            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="font-mono text-[0.64rem] uppercase tracking-wider text-faint">
                {e.when}
              </span>
              <span
                className={`rounded-full border px-1.5 py-px font-mono text-[0.52rem] uppercase tracking-wider ${
                  e.kind === "work" ? "border-maroon/35 text-maroon" : "border-line text-faint"
                }`}
              >
                {e.kind === "work" ? "Work" : "Study"}
              </span>
            </div>

            <h3 className="mt-0.5 text-[0.92rem] font-semibold leading-snug">{e.role}</h3>
            <p className="text-[0.78rem] text-muted">
              {e.org}
              {e.place && <span className="text-faint"> · {e.place}</span>}
            </p>
            {e.note && (
              <p className="mt-0.5 max-w-lg text-[0.76rem] leading-snug text-faint">{e.note}</p>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
