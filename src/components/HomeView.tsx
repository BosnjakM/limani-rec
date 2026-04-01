"use client";

import { Benefits } from "./Benefits";
import { FinalCta } from "./FinalCta";
import { FounderSection } from "./FounderSection";
import { Hero } from "./Hero";
import { IntroSplash } from "./IntroSplash";
import { Process } from "./Process";
import { QuoteBand } from "./QuoteBand";
import { TrustStrip } from "./TrustStrip";
import { useIntroGate } from "./useIntroGate";

export function HomeView() {
  const { showBootCover, showIntroSplash, introComplete, markIntroSeen } =
    useIntroGate();

  return (
    <>
      {showBootCover ? (
        <div
          className="fixed inset-0 z-[200] bg-bg-deep"
          aria-hidden
        />
      ) : null}
      <IntroSplash open={showIntroSplash} onComplete={markIntroSeen} />
      <Hero introComplete={introComplete} />
      <TrustStrip />
      <FounderSection />
      <QuoteBand />
      <Benefits />
      <Process />
      <FinalCta />
    </>
  );
}
