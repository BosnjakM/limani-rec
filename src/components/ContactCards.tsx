"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SITE, waLink } from "@/lib/site";

type Card = {
  title: string;
  description: string;
  action: string;
  href: string;
  external?: boolean;
};

const cards: Card[] = [
  {
    title: "WhatsApp Business",
    description: "Schnell und unkompliziert — schreiben Sie uns direkt.",
    action: "Jetzt auf WhatsApp schreiben",
    href: waLink,
    external: true,
  },
  {
    title: "E-Mail",
    description: "Senden Sie uns Ihre Unterlagen oder Fragen per Mail.",
    action: "E-Mail senden",
    href: `mailto:${SITE.email}`,
  },
  {
    title: "Telefon",
    description: "Lieber persönlich sprechen? Wir sind für Sie da.",
    action: "Jetzt anrufen",
    href: `tel:${SITE.phoneTel}`,
  },
];

export function ContactCards() {
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {cards.map((c, i) => (
        <motion.a
          key={c.title}
          href={c.href}
          target={c.external ? "_blank" : undefined}
          rel={c.external ? "noopener noreferrer" : undefined}
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{
            duration: reduce ? 0.01 : 0.48,
            delay: reduce ? 0 : i * 0.12,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
          whileHover={reduce ? undefined : { y: -4 }}
          className="card-elevated group flex flex-col rounded-2xl p-8"
        >
          <h3 className="font-[family-name:var(--font-outfit)] text-xl font-semibold text-white">
            {c.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
            {c.description}
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-teal transition-colors group-hover:text-white">
            {c.action}
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </motion.a>
      ))}
    </div>
  );
}
