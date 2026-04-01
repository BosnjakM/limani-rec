"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { GradientButton } from "./GradientButton";
import { SITE } from "@/lib/site";

export function FinalCta() {
  const reduce = useReducedMotion();

  return (
    <section className="relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-transparent" />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/[0.1] bg-gradient-to-br from-bg-elevated via-bg-elevated to-accent/10 px-8 py-12 text-center shadow-[0_32px_80px_-40px_rgba(92,111,214,0.45)] sm:px-12 sm:py-14"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-teal">
          Nächster Schritt
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
          Bereit für die passende Verbindung?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-muted">
          Ob Sie Karriere machen oder Ihr Team verstärken möchten — sprechen Sie
          mit {SITE.name}. Wir melden uns persönlich bei Ihnen.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <GradientButton href="/bewerber">Ich bin Bewerber</GradientButton>
          <GradientButton href="/unternehmen" variant="secondary">
            Ich bin Unternehmen
          </GradientButton>
        </div>
        <p className="mt-10 text-sm text-muted">
          Lieber direkt?{" "}
          <Link
            href="/home"
            className="font-medium text-accent-teal underline-offset-4 hover:text-white hover:underline"
          >
            Zur Startseite
          </Link>
        </p>
      </motion.div>
    </section>
  );
}
