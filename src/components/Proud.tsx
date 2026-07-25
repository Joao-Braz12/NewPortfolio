import { moments, type Moment } from "@/data/moments";
import { Section } from "./primitives/Section";
import { RevealChild, RevealGroup } from "./primitives/Reveal";

const accent: Record<Moment["accent"], { bar: string; text: string }> = {
  olive: { bar: "bg-olive", text: "text-olive" },
  sand: { bar: "bg-sand", text: "text-sand" },
  maroon: { bar: "bg-maroon", text: "text-maroon" },
};

export function Proud() {
  return (
    <Section
      id="proud"
      title="Proudest moments"
      subtitle="Not a job list — the things that were hard at the time."
    >
      <RevealGroup className="grid gap-2 sm:grid-cols-2" stagger={0.07}>
        {moments.map((m) => {
          const a = accent[m.accent];
          return (
            <RevealChild
              key={m.id}
              className="card card-hover group relative flex flex-col overflow-hidden p-4"
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100 ${a.bar}`}
              />
              <span className="label">{m.year}</span>
              <h3 className="mt-1.5 font-display text-[1.02rem] font-semibold tracking-tight">
                {m.title}
              </h3>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{m.why}</p>
              {m.stat && (
                <p className="mt-auto flex items-baseline gap-2 pt-3">
                  <span className={`font-display text-xl font-semibold ${a.text}`}>
                    {m.stat.value}
                  </span>
                  <span className="label">{m.stat.label}</span>
                </p>
              )}
            </RevealChild>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
