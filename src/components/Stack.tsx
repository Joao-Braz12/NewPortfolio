"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { stack, stackCategories, type StackCategory } from "@/data/stack";
import { profile } from "@/data/profile";
import { Section } from "./primitives/Section";

type Filter = "All" | StackCategory;

export function Stack() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = useMemo(
    () => (filter === "All" ? stack : stack.filter((t) => t.category === filter)),
    [filter]
  );

  return (
    <Section
      id="stack"
      title="Tech stack"
      action={
        <div className="flex flex-wrap gap-1">
          {(["All", ...stackCategories] as Filter[]).map((c) => {
            const on = filter === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={on}
                className={`relative rounded-full px-2.5 py-1 text-[0.72rem] transition-colors ${
                  on ? "text-bg" : "text-muted hover:text-ink"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="stack-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {c}
              </button>
            );
          })}
        </div>
      }
    >
      <motion.ul layout className="flex flex-wrap gap-1.5">
        <AnimatePresence mode="popLayout">
          {shown.map((t) => (
            <motion.li
              key={t.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`chip ${
                t.core ? "border-olive/40 bg-olive/10 font-semibold text-olive" : ""
              }`}
            >
              {t.core && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-olive" />}
              {t.name}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.74rem] text-faint">
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-olive" />
          What I reach for first
        </span>
        <span>
          {profile.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
        </span>
      </p>
    </Section>
  );
}
