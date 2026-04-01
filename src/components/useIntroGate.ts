"use client";

import { useReducedMotion } from "framer-motion";
import { useLayoutEffect, useState } from "react";

const STORAGE_KEY = "limani-intro-seen";

/**
 * Intro nur beim ersten Besuch pro Browser-Tab (sessionStorage).
 * Bei „prefers-reduced-motion“ wird es übersprungen.
 */
export function useIntroGate() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"pending" | "play" | "done">("pending");

  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => {
      if (reduce) {
        setPhase("done");
        return;
      }
      try {
        if (sessionStorage.getItem(STORAGE_KEY) === "1") {
          setPhase("done");
          return;
        }
      } catch {
        /* private mode */
      }
      setPhase("play");
    });
    return () => cancelAnimationFrame(id);
  }, [reduce]);

  const markIntroSeen = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* */
    }
    setPhase("done");
  };

  return {
    showBootCover: phase === "pending",
    showIntroSplash: phase === "play",
    introComplete: phase === "done",
    markIntroSeen,
  };
}
