"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const steps = [
  { n: "1", title: "Kontakt aufnehmen", desc: "Sie erreichen uns per WhatsApp, E-Mail oder Telefon." },
  { n: "2", title: "Bedarf analysieren", desc: "Wir klären Rolle, Kultur und Anforderungen." },
  { n: "3", title: "Matching mit Kandidaten", desc: "Wir identifizieren passende Profile aus unserem Netzwerk." },
  { n: "4", title: "Erfolgreiche Vermittlung", desc: "Begleitung bis zum Start — und darüber hinaus." },
];

export function Process() {
  const reduce = useReducedMotion();

  return (
    <section className="section-band-deep relative overflow-hidden px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-teal/25 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Ablauf"
          title="So arbeiten wir"
          subtitle="Transparent in vier Schritten — von der ersten Nachricht bis zur erfolgreichen Vermittlung."
        />

        <div className="relative mt-16">
          <div
            className="pointer-events-none absolute top-12 right-0 left-0 hidden h-0.5 bg-gradient-to-r from-accent/20 via-accent/50 to-accent-teal/30 lg:block"
            aria-hidden
          />
          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: reduce ? 0.01 : 0.52,
                  delay: reduce ? 0 : i * 0.09,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="relative rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 shadow-lg shadow-black/20 backdrop-blur-sm"
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-deep text-lg font-bold text-white shadow-md shadow-accent/30 ring-4 ring-bg-deep">
                  {s.n}
                </span>
                <h3 className="mt-5 font-[family-name:var(--font-outfit)] text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
