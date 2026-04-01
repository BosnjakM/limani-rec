import type { Metadata } from "next";
import { ContactCards } from "@/components/ContactCards";
import { FinalCta } from "@/components/FinalCta";
import { BewerberForm } from "@/components/Forms";
import { Benefits } from "@/components/Benefits";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";

export const metadata: Metadata = {
  title: "Bewerber",
  description:
    "Du suchst einen Job? Melde dich bei Limani Recruiting — WhatsApp, E-Mail, Telefon oder Profil-Formular.",
};

export default function BewerberPage() {
  return (
    <main className="flex-1">
      <PageHero
        eyebrow="Für Bewerber"
        title="Du suchst den Job, der zu dir passt?"
        lede="Melde dich unkompliziert — wir hören zu, vernetzen dich diskret und begleiten dich bis zum nächsten Karriereschritt."
        accent="teal"
      />
      <section className="section-band relative px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl">
          <div className="mt-4">
            <ContactCards />
          </div>
          <div className="mx-auto mt-16 max-w-xl">
            <BewerberForm />
          </div>
        </div>
      </section>
      <Benefits />
      <Process />
      <FinalCta />
    </main>
  );
}
