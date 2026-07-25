import { clients } from "@/data/clients";
import { Section } from "./primitives/Section";
import { LogoMark } from "./primitives/LogoMark";
import { RevealChild, RevealGroup } from "./primitives/Reveal";
import { ArrowUpRight } from "./primitives/Icons";
import type { Client } from "@/data/clients";

function ClientGrid({ items }: { items: Client[] }) {
  return (
    <RevealGroup className="grid gap-2 sm:grid-cols-2" stagger={0.05}>
      {items.map((c) => {
        const Tag = c.href ? "a" : "div";
        return (
          <RevealChild key={c.id}>
            <Tag
              {...(c.href
                ? { href: c.href, target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="card card-hover group flex h-full items-start gap-3 p-3.5"
            >
              <LogoMark name={c.name} mark={c.mark} hue={c.hue} logo={c.logo} size={38} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="flex items-center gap-1 truncate text-[0.9rem] font-semibold">
                    {c.name}
                    {c.href && (
                      <ArrowUpRight className="h-3 w-3 shrink-0 text-faint opacity-0 transition-opacity group-hover:opacity-100" />
                    )}
                  </h3>
                  <span className="shrink-0 font-mono text-[0.62rem] text-faint">
                    {c.year}
                  </span>
                </div>
                <p className="mt-0.5 text-[0.78rem] leading-snug text-muted">{c.what}</p>
              </div>
            </Tag>
          </RevealChild>
        );
      })}
    </RevealGroup>
  );
}

export function Clients() {
  const internships = clients.filter((c) => c.kind === "role");
  const freelance = clients.filter((c) => c.kind === "paid");

  return (
    <>
      <Section
        id="clients"
        title="Internships"
        subtitle="Where I've worked inside someone else's codebase, on someone else's deadline."
        divider={false}
      >
        <ClientGrid items={internships} />
      </Section>

      <Section id="freelance" title="Freelance" divider={false}>
        <ClientGrid items={freelance} />
      </Section>
    </>
  );
}
