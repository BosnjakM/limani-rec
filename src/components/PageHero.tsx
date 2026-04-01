"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  lede: string;
  /** leichter Farbakzent für Unterscheidung Bewerber / Unternehmen */
  accent?: "teal" | "violet";
};

export function PageHero({ eyebrow, title, lede, accent = "teal" }: Props) {
  const reduce = useReducedMotion();
  const glow =
    accent === "violet"
      ? "from-accent/20 via-transparent to-accent-teal/5"
      : "from-accent-teal/15 via-transparent to-accent/10";

  return (
    <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-32">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${glow}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(92,111,214,0.12),transparent)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0.01 : 0.55,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-teal">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-outfit)] text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-[3.15rem]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {lede}
          </p>
          <div className="mt-8 h-px w-24 bg-gradient-to-r from-accent-teal/90 to-transparent sm:w-32" />
        </motion.div>
      </div>
    </section>
  );
}
