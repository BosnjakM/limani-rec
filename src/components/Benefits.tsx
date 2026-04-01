"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const items = [
  {
    title: "Schnelle Vermittlung",
    body: "Wir finden schnell passende Kandidaten — ohne Kompromisse bei der Qualität.",
  },
  {
    title: "Starkes Netzwerk",
    body: "Großes Netzwerk an qualifizierten Fachkräften über verschiedene Branchen.",
  },
  {
    title: "Persönliche Betreuung",
    body: "Direkter Kontakt und individuelle Unterstützung in jeder Phase.",
  },
];

export function Benefits() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12 },
    },
  };

  const item = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_100%,rgba(61,155,205,0.06),transparent)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Vorteile"
          title="Warum Limani Recruiting"
          subtitle="Recruiting, das sich anders anfühlt — klar, fair und mit echtem Interesse an Ihrem Erfolg."
        />

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {items.map((card, i) => (
            <motion.li
              key={card.title}
              variants={item}
              whileHover={reduce ? undefined : { y: -5, transition: { duration: 0.2 } }}
              className="card-elevated group relative overflow-hidden rounded-2xl p-8 pt-10"
            >
              <span
                className="pointer-events-none absolute -right-2 -top-4 font-[family-name:var(--font-outfit)] text-7xl font-bold tabular-nums text-white/[0.04] transition-colors group-hover:text-accent/10 sm:text-8xl"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative font-[family-name:var(--font-outfit)] text-xl font-semibold text-white">
                {card.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {card.body}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
