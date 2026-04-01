"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { GradientButton } from "./GradientButton";
import { SectionHeader } from "./SectionHeader";
import { ASSETS } from "@/lib/assets";

export function FounderSection() {
  const reduce = useReducedMotion();

  return (
    <section className="section-band relative px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: reduce ? 0.01 : 0.65,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="relative mx-auto w-full max-w-md lg:mx-0"
          >
            <div className="absolute -inset-1 rounded-[1.35rem] bg-gradient-to-br from-accent/30 via-transparent to-accent-teal/25 opacity-60 blur-sm" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.1] bg-bg-elevated shadow-[0_28px_70px_-30px_rgba(92,111,214,0.35)]">
              <Image
                src={ASSETS.founder}
                alt="Artan Limani, Inhaber von Limani Recruiting"
                fill
                className="object-cover object-[center_15%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={false}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-deep/60 via-transparent to-transparent" />
            </div>
            <p className="mt-5 text-center text-sm font-medium text-foreground lg:text-left">
              Artan Limani
              <span className="block text-xs font-normal text-muted">
                Inhaber · Limani Recruiting
              </span>
            </p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: reduce ? 0.01 : 0.65,
              delay: reduce ? 0 : 0.06,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
          >
            <SectionHeader
              align="left"
              eyebrow="Über uns"
              title="Persönlich. Diskret. Effizient."
              subtitle="Limani Recruiting unterstützt Unternehmen dabei, die richtigen Talente zu finden — und Bewerbern, die passende Karrierechance zu entdecken."
            />
            <p className="mt-8 text-base leading-relaxed text-muted sm:text-lg">
              Hinter jedem Matching steht ein direkter Ansprechpartner. Sie wissen
              immer, mit wem Sie sprechen — ohne Umwege.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <GradientButton href="/bewerber">Bewerber</GradientButton>
              <GradientButton href="/unternehmen" variant="secondary">
                Unternehmen
              </GradientButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
