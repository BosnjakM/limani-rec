import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start",
  description: `${SITE.name} — ${SITE.tagline} Qualifizierte Talente und starke Unternehmen verbinden.`,
};

export default function HomePage() {
  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <HomeView />
    </main>
  );
}
