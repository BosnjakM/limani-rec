"use client";

import { motion, useReducedMotion } from "framer-motion";

export function QuoteBand() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/15 via-bg-deep to-accent-teal/10" />
      <div className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-accent/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-accent-teal/15 blur-[90px]" />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }}
        className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <span
          className="text-5xl leading-none text-accent-teal/40 sm:text-6xl"
          aria-hidden
        >
          “
        </span>
        <blockquote className="font-[family-name:var(--font-outfit)] text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl md:text-3xl md:leading-snug">
          Recruitment ist Vertrauenssache. Wir verbinden Menschen und
          Unternehmen —{" "}
          <span className="text-accent-teal">schnell, diskret, auf Augenhöhe.</span>
        </blockquote>
        <p className="mt-8 text-sm text-muted">
          So arbeiten wir — für Bewerber und Arbeitgeber gleichermassen.
        </p>
      </motion.div>
    </section>
  );
}
