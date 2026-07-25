"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "./primitives/Icons";

const links = [
  { label: "Work", href: "#work" },
  { label: "Internships", href: "#clients" },
  { label: "Stack", href: "#stack" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <motion.nav
        initial={false}
        /* Explicit rgba on both ends: motion can't interpolate the `transparent`
           keyword or a CSS variable, so the bar would snap instead of fading.
           These are --surface, --line and --shadow-card at zero alpha. */
        animate={{
          backgroundColor: scrolled
            ? "rgba(251, 248, 241, 0.85)"
            : "rgba(251, 248, 241, 0)",
          borderColor: scrolled ? "rgba(31, 26, 29, 0.1)" : "rgba(31, 26, 29, 0)",
          boxShadow: scrolled
            ? "0 6px 18px -12px rgba(31, 26, 29, 0.14)"
            : "0 6px 18px -12px rgba(31, 26, 29, 0)",
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-full border px-2.5 py-1.5 backdrop-blur-xl"
      >
        <a href="#top" className="group flex items-center gap-2 pl-0.5">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-[0.6rem] font-bold text-bg transition-transform duration-500 group-hover:rotate-[20deg]">
            {profile.initials}
          </span>
          <span className="text-[0.82rem] font-semibold tracking-tight">
            {profile.shortName}
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-2.5 py-1 text-[0.78rem] text-muted transition-colors hover:bg-bg-2 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[0.78rem] font-semibold text-bg transition-transform duration-300 hover:-translate-y-0.5"
        >
          Email
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </motion.nav>
    </header>
  );
}
