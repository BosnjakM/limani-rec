"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ASSETS } from "@/lib/assets";
import { SITE } from "@/lib/site";

type Props = {
  open: boolean;
  onComplete: () => void;
};

/**
 * Vollbild mit Logo sehr groß → kurz halten → Iris öffnet sich (Kreis schließt),
 * Logo zoomt/blurred weg — darunter ist die Seite schon gerendert.
 */
export function IntroSplash({ open, onComplete }: Props) {
  const [stage, setStage] = useState<"enter" | "hold" | "exit">("enter");
  const finished = useRef(false);

  const onDoneRef = useRef(onComplete);
  useEffect(() => {
    onDoneRef.current = onComplete;
  }, [onComplete]);

  const safeComplete = () => {
    if (finished.current) return;
    finished.current = true;
    onDoneRef.current();
  };

  useEffect(() => {
    if (!open || stage !== "enter") return;
    const t = window.setTimeout(() => setStage("hold"), 600);
    return () => clearTimeout(t);
  }, [open, stage]);

  useEffect(() => {
    if (!open || stage !== "hold") return;
    const t = window.setTimeout(() => setStage("exit"), 800);
    return () => clearTimeout(t);
  }, [open, stage]);

  useEffect(() => {
    if (!open || stage !== "exit") return;
    const t = window.setTimeout(() => safeComplete(), 1020);
    return () => clearTimeout(t);
  }, [open, stage]); // safeComplete stable via ref

  const brandLine = SITE.name.toUpperCase().split(" ").join(" · ");

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="intro-splash"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-bg-deep"
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          animate={
            stage === "exit"
              ? { clipPath: "circle(0% at 50% 50%)" }
              : { clipPath: "circle(150% at 50% 50%)" }
          }
          transition={
            stage === "exit"
              ? { duration: 0.95, ease: [0.65, 0, 0.35, 1] }
              : { duration: 0 }
          }
        >
          <div className="relative z-10 flex flex-col items-center px-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.76 }}
              animate={
                stage === "exit"
                  ? {
                      opacity: 0,
                      scale: 2.05,
                      filter: "blur(16px)",
                    }
                  : { opacity: 1, scale: 1, filter: "blur(0px)" }
              }
              transition={
                stage === "exit"
                  ? { duration: 0.92, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.logo}
                alt=""
                width={900}
                height={340}
                decoding="async"
                fetchPriority="high"
                className="pointer-events-none max-h-[min(56vh,520px)] w-auto max-w-[min(94vw,780px)] object-contain"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={
                stage === "exit"
                  ? { opacity: 0, y: -10 }
                  : { opacity: 1, y: 0 }
              }
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-12 font-[family-name:var(--font-outfit)] text-xs font-medium tracking-[0.28em] text-muted sm:text-sm"
            >
              {brandLine}
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
