"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "scale" | "blur";

const offsets: Record<Direction, Record<string, number>> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: -36 },
  right: { x: 36 },
  scale: { scale: 0.94 },
  blur: { y: 16 },
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.65,
  className,
  as = "div",
  amount = 0.25,
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span" | "p" | "h2";
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const from = offsets[direction];

  const variants: Variants = {
    hidden: reduce
      ? { opacity: 0 }
      : {
          opacity: 0,
          ...from,
          ...(direction === "blur" ? { filter: "blur(8px)" } : {}),
        },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      ...(direction === "blur" ? { filter: "blur(0px)" } : {}),
      transition: { duration, delay, ease: EASE },
    },
  };

  const Tag = motion[as];

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Tag>
  );
}

/** Parent for staggered lists. Children must be `RevealChild`. */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  delay = 0,
  as = "div",
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "section" | "ol";
  amount?: number;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </Tag>
  );
}

export function RevealChild({
  children,
  direction = "up",
  className,
  as = "div",
}: {
  children: ReactNode;
  direction?: Direction;
  className?: string;
  as?: "div" | "li" | "span" | "a";
}) {
  const reduce = useReducedMotion();
  const from = offsets[direction];
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, ...from },
        show: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.55, ease: EASE },
        },
      }}
    >
      {children}
    </Tag>
  );
}
