import type { Metadata } from "next";
import { ContactCards } from "@/components/ContactCards";
import { FinalCta } from "@/components/FinalCta";
import { UnternehmenForm } from "@/components/Forms";
import { Benefits } from "@/components/Benefits";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";

export const metadata: Metadata = {
  title: "Unternehmen",
  description:
    "Sie suchen qualifizierte Mitarbeiter? Limani Recruiting findet passende Kandidaten für Ihre offenen Stellen.",
};

export default function UnternehmenPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Für Unternehmen"
        title="Die richtigen Menschen für Ihre offenen Rollen"
        lede="Wir übernehmen die Suche, das Matching und die Diskretion — Sie behalten den Überblick und gewinnen Zeit."
        accent="violet"
      />
      <section className="section-band relative px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          <div className="mt-4 grid gap-14 lg:grid-cols-2 lg:items-start lg:gap-16">
            <UnternehmenForm />
            <div>
              <h2 className="font-[family-name:var(--font-outfit)] text-xl font-semibold text-white sm:text-2xl">
                Direkt Kontakt aufnehmen
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Gleicher persönlicher Service — wählen Sie den Kanal, der zu Ihrem
                Alltag passt.
              </p>
              <div className="mt-8">
                <ContactCards />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Benefits />
      <Process />
      <FinalCta />
    </main>
  );
}
