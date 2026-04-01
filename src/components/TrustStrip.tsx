"use client";

import { motion, useReducedMotion } from "framer-motion";

const stats = [
  { value: "24h", label: "Rückmeldung", hint: "Erstkontakt zählt" },
  { value: "1:1", label: "Ansprechpartner", hint: "Kein Callcenter" },
  { value: "100%", label: "Diskretion", hint: "Vertraulichkeit" },
  { value: "CH", label: "Schweizweit", hint: "Regional verwurzelt" },
];

export function TrustStrip() {
  const reduce = useReducedMotion();

  return (
    <section className="relative border-y border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-transparent py-14 sm:py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(92,111,214,0.08),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted"
        >
          Vertrauen · Tempo · Qualität
        </motion.p>
        <ul className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
          {stats.map((s, i) => (
            <motion.li
              key={s.value}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{
                duration: 0.5,
                delay: reduce ? 0 : i * 0.08,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="text-center md:text-left"
            >
              <p className="font-[family-name:var(--font-outfit)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                <span className="bg-gradient-to-br from-white via-white to-accent-teal/90 bg-clip-text text-transparent">
                  {s.value}
                </span>
              </p>
              <p className="mt-2 text-sm font-semibold text-foreground">
                {s.label}
              </p>
              <p className="mt-1 text-xs text-muted">{s.hint}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
