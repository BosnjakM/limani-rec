"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: Props) {
  const reduce = useReducedMotion();
  const isCenter = align === "center";

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reduce ? 0.01 : 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className={
        isCenter
          ? "mx-auto max-w-3xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-teal">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-[family-name:var(--font-outfit)] text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[2.35rem] md:leading-tight">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      ) : null}
      <div
        className={
          isCenter
            ? "mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-accent/60 to-transparent sm:w-24"
            : "mt-6 h-px w-16 bg-gradient-to-r from-accent-teal/80 to-transparent sm:w-20"
        }
        aria-hidden
      />
    </motion.div>
  );
}
