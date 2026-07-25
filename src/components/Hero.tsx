"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { profile } from "@/data/profile";
import { ArrowUpRight, Globe, Pin, platformIcons } from "./primitives/Icons";

/** Photo banner behind the header. A slight parallax tilt follows the cursor. */
function PhotoBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const x = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const y = useTransform(sy, [-0.5, 0.5], [-6, 6]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative h-32 overflow-hidden rounded-xl border border-line bg-bg-2 sm:h-40"
    >
      <motion.div style={{ x, y }} className="absolute inset-[-4%]">
        <Image
          src="/car.jpg"
          alt=""
          fill
          sizes="(min-width: 640px) 896px, 100vw"
          priority
          className="object-cover"
        />
      </motion.div>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-bg/45 to-transparent"
      />
    </div>
  );
}

export function Hero() {
  const chips = [
    { icon: Pin, text: `${profile.location.city}, ${profile.location.country}` },
    { icon: Globe, text: `From ${profile.origin.city}` },
  ];

  return (
    <section id="top" className="pt-16 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <PhotoBanner />
      </motion.div>

      <div className="relative -mt-9 px-1">
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-block"
        >
          <div className="relative h-[72px] w-[72px] overflow-hidden rounded-xl border-4 border-bg bg-bg-2 shadow-[var(--shadow-lift)]">
            <Image
              src={profile.photo}
              alt={profile.photoAlt}
              fill
              sizes="72px"
              priority
              className="object-cover"
            />
          </div>
          {profile.status.available && (
            <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
              <span className="ping-ring absolute inline-flex h-full w-full rounded-full bg-olive" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-bg bg-olive" />
            </span>
          )}
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } } }}
          className="mt-3.5"
        >
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="text-[1.9rem] font-semibold tracking-tight sm:text-[2.3rem]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="mt-1 font-mono text-[0.76rem] text-muted"
          >
            {profile.disciplines.join(" · ")}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="mt-3 flex flex-wrap items-center gap-1.5"
          >
            {profile.status.available && (
              <span className="chip border-olive/40 bg-olive/10 text-olive">
                <span className="h-1.5 w-1.5 rounded-full bg-olive" />
                {profile.status.label}
              </span>
            )}
            {chips.map(({ icon: Icon, text }) => (
              <span key={text} className="chip">
                <Icon className="h-3 w-3" />
                {text}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="mt-5 max-w-2xl space-y-2"
          >
            {profile.bio.map((line) => (
              <p key={line} className="flex gap-2.5 text-[0.88rem] leading-relaxed text-muted">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-olive" />
                {line}
              </p>
            ))}
          </motion.div>

          {/* platform rail — "cross reference your personal platforms" */}
          <motion.ul
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="mt-5 flex flex-wrap gap-1.5"
          >
            {profile.platforms.map((p) => {
              const Icon = platformIcons[p.icon as keyof typeof platformIcons];
              const external = p.href.startsWith("http");
              return (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[0.78rem] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong"
                  >
                    <Icon className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-ink" />
                    {p.label}
                    <ArrowUpRight className="h-3 w-3 text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
