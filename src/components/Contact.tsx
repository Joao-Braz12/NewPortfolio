import { profile } from "@/data/profile";
import { Reveal } from "./primitives/Reveal";
import { ArrowUpRight, platformIcons } from "./primitives/Icons";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden scroll-mt-20 py-14 text-center sm:py-20">
      <hr className="mb-14 border-t border-line sm:mb-20" />
      <span
        aria-hidden="true"
        className="aurora float-slow left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 bg-[radial-gradient(circle,var(--olive)_0%,transparent_66%)] opacity-25"
      />

      <Reveal direction="up" className="relative">
        <h2 className="font-display text-[1.7rem] font-semibold tracking-tight sm:text-[2rem]">
          Let&rsquo;s build something solid.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[0.88rem] leading-relaxed text-muted">
          Open to backend and full-stack roles, and to freelance work. Email is the
          fastest way to reach me.
        </p>

        <a href={`mailto:${profile.email}`} className="pill pill-primary mt-6">
          {profile.email}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <ul className="mt-5 flex flex-wrap justify-center gap-1.5">
          {profile.platforms
            .filter((p) => p.icon !== "mail")
            .map((p) => {
              const Icon = platformIcons[p.icon as keyof typeof platformIcons];
              const external = p.href.startsWith("http");
              return (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="chip gap-1.5 hover:border-olive hover:text-olive"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {p.label}
                  </a>
                </li>
              );
            })}
        </ul>
      </Reveal>
    </section>
  );
}
