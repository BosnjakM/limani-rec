"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { SITE } from "@/lib/site";

const fields = [
  { name: "company", label: "Unternehmen", type: "text", required: true },
  { name: "position", label: "Position", type: "text", required: true },
  { name: "industry", label: "Branche", type: "text", required: true },
  { name: "location", label: "Standort", type: "text", required: true },
  { name: "description", label: "Beschreibung", type: "textarea", required: true },
  { name: "contact", label: "Kontaktperson", type: "text", required: true },
] as const;

export function UnternehmenForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = fields
      .map((f) => {
        const v = fd.get(f.name);
        return `${f.label}: ${v || "—"}`;
      })
      .join("\n");
    const subject = encodeURIComponent("Offene Stelle melden");
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      onSubmit={onSubmit}
      className="card-elevated rounded-2xl p-8"
    >
      <h3 className="font-[family-name:var(--font-outfit)] text-xl font-semibold text-white">
        Offene Stelle melden
      </h3>
      <p className="mt-2 text-sm text-muted">
        Wir nehmen Ihre Stelle in unsere Kandidatenliste auf und finden passende
        Bewerber.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {fields.map((f) =>
          f.type === "textarea" ? (
            <label key={f.name} className="block sm:col-span-2">
              <span className="text-xs font-medium text-muted">{f.label}</span>
              <textarea
                name={f.name}
                required={f.required}
                rows={5}
                className="mt-2 w-full rounded-xl border border-white/10 bg-bg-deep/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none"
                placeholder="Rolle, Anforderungen, Benefits …"
              />
            </label>
          ) : (
            <label key={f.name} className="block">
              <span className="text-xs font-medium text-muted">{f.label}</span>
              <input
                name={f.name}
                type={f.type}
                required={f.required}
                className="mt-2 w-full rounded-xl border border-white/10 bg-bg-deep/80 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none"
              />
            </label>
          ),
        )}
      </div>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-8 w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-white shadow-md shadow-black/20 transition-colors hover:bg-accent-deep sm:max-w-xs"
      >
        Stelle einreichen
      </motion.button>
      {sent && (
        <p className="mt-4 text-sm text-accent-teal">
          E-Mail-Client wird geöffnet — alternativ: {SITE.email}
        </p>
      )}
    </motion.form>
  );
}
