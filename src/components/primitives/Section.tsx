import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Compact section chrome: a modest heading, an optional one-line subtitle, and
 * an optional right-aligned action. Deliberately small — the content is the
 * point, not the section header.
 */
export function Section({
  id,
  title,
  subtitle,
  action,
  children,
  divider = true,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  /** Hairline above the section. Off for the first block after the header. */
  divider?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-9 sm:py-11">
      {divider && <hr className="mb-9 border-t border-line sm:mb-11" />}
      <Reveal direction="up">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
          <h2 className="font-display text-[1.35rem] font-semibold tracking-tight sm:text-[1.5rem]">
            {title}
          </h2>
          {action}
        </div>
        {subtitle && (
          <p className="-mt-3 mb-5 max-w-xl text-[0.85rem] leading-relaxed text-muted">
            {subtitle}
          </p>
        )}
      </Reveal>
      {children}
    </section>
  );
}
