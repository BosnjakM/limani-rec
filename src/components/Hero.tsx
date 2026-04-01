"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FloatingBackground } from "./FloatingBackground";
import { GradientButton } from "./GradientButton";
import { SITE } from "@/lib/site";

type Props = {
  /** Nach Intro-Animation: Hero-Inhalt fährt ein */
  introComplete?: boolean;
};

export function Hero({ introComplete = true }: Props) {
  const reduce = useReducedMotion();

  const spring = reduce
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 400, damping: 30, mass: 0.9 };

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.11,
        delayChildren: reduce ? 0 : 0.08,
      },
    },
  };

  const slideUp = {
    hidden: { opacity: 1, y: reduce ? 0 : 36 },
    show: {
      opacity: 1,
      y: 0,
      transition: spring,
    },
  };

  const animateState = introComplete ? "show" : "hidden";

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 sm:px-6 lg:px-8">
      <FloatingBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Kein Logo in der Mitte — war im Vollbild-Intro; hier nur große Markenzeile */}
        <motion.div
          className="flex w-full flex-col items-center text-center"
          variants={container}
          initial="hidden"
          animate={animateState}
        >
          <motion.h1
            variants={slideUp}
            className="max-w-5xl font-[family-name:var(--font-outfit)] font-semibold tracking-tight text-white"
          >
            <span className="block text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-br from-white via-white to-accent-teal/90 bg-clip-text text-transparent">
                Limani
              </span>{" "}
              <span className="text-white">Recruiting</span>
            </span>
            <span
              className="mx-auto my-6 block h-px w-28 max-w-full bg-gradient-to-r from-transparent via-accent-teal/90 to-transparent sm:my-8 sm:w-36"
              aria-hidden
            />
            <span className="mx-auto block max-w-4xl text-2xl leading-snug sm:text-3xl md:text-4xl lg:text-[2.35rem] lg:leading-tight">
              <span className="headline-accent">{SITE.tagline}</span>
            </span>
          </motion.h1>

          <motion.p
            variants={slideUp}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Wir verbinden qualifizierte Talente mit starken Unternehmen.
          </motion.p>

          <motion.div
            variants={slideUp}
            className="mt-11 flex w-full max-w-md flex-col gap-3 sm:mx-auto sm:max-w-none sm:flex-row sm:justify-center sm:gap-4"
          >
            <GradientButton href="/bewerber" className="w-full sm:w-auto">
              Ich bin Bewerber
            </GradientButton>
            <GradientButton
              href="/unternehmen"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              Ich bin Unternehmen
            </GradientButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
