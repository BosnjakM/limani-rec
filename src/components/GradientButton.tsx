"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function GradientButton({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  const reduce = useReducedMotion();

  const base =
    "relative inline-flex min-h-[50px] items-center justify-center rounded-xl px-7 py-3 text-[15px] font-semibold tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal";

  const styles =
    variant === "primary"
      ? "bg-accent text-white shadow-lg shadow-accent/25 ring-1 ring-white/10 transition-all duration-200 hover:bg-accent-deep hover:shadow-xl hover:shadow-accent/35 hover:ring-white/15"
      : "border border-white/15 bg-white/[0.03] text-foreground backdrop-blur-sm transition-all duration-200 hover:border-accent/45 hover:bg-white/[0.07]";

  return (
    <motion.div
      whileHover={reduce ? undefined : { scale: 1.02 }}
      whileTap={reduce ? undefined : { scale: 0.985 }}
    >
      <Link href={href} className={`${base} ${styles} ${className}`}>
        {children}
      </Link>
    </motion.div>
  );
}
