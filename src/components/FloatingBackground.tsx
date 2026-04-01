"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Sehr dezente Hintergrundbewegung — wirkt seriös, nicht nach Tech-Startup.
 * Bei „prefers-reduced-motion“ statisch.
 */
export function FloatingBackground() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-10%,rgba(92,111,214,0.09),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_50%,rgba(61,155,205,0.05),transparent)]" />
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-10%,rgba(92,111,214,0.1),transparent)]"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -left-[20%] top-1/4 h-[min(70vw,420px)] w-[min(70vw,420px)] rounded-full bg-accent/12 blur-[100px]"
        animate={{ x: [0, 28, 0], y: [0, -18, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[15%] bottom-1/4 h-[min(55vw,320px)] w-[min(55vw,320px)] rounded-full bg-accent-teal/10 blur-[90px]"
        animate={{ x: [0, -22, 0], y: [0, 14, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
