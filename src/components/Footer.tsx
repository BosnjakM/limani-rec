"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { SITE, waLink } from "@/lib/site";

export function Footer() {
  const reduce = useReducedMotion();

  return (
    <footer className="relative mt-auto border-t border-white/[0.08] bg-gradient-to-b from-bg-elevated/60 to-bg-deep">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: reduce ? 0.01 : 0.5,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="max-w-sm"
          >
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 w-fit">
              <BrandLogo variant="footer" />
            </div>
            <p className="mt-4 font-[family-name:var(--font-outfit)] text-lg font-semibold text-white">
              {SITE.name}
            </p>
            <p className="mt-2 text-sm text-muted">
              Persönliche Vermittlung zwischen Talent und Unternehmen.
            </p>
          </motion.div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Kontakt
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/90 transition-colors hover:text-accent-teal"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-foreground/90 transition-colors hover:text-accent-teal"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="text-foreground/90 transition-colors hover:text-accent-teal"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/90 transition-colors hover:text-accent-teal"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Navigation
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <Link
                  href="/home"
                  className="text-foreground/90 hover:text-accent-teal"
                >
                  Start
                </Link>
              </li>
              <li>
                <Link
                  href="/bewerber"
                  className="text-foreground/90 hover:text-accent-teal"
                >
                  Bewerber
                </Link>
              </li>
              <li>
                <Link
                  href="/unternehmen"
                  className="text-foreground/90 hover:text-accent-teal"
                >
                  Unternehmen
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-white/[0.06] pt-8 text-center text-xs text-muted">
          © {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
