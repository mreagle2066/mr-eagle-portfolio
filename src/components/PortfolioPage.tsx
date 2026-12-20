"use client";

import { useEffect, useState } from "react";
import { IDENTITY_SLIDES } from "@/data/portfolio";
import { ScrollProgress } from "./ScrollProgress";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { HighlightStats } from "./HighlightStats";
import { About } from "./About";
import { WorkSection } from "./WorkSection";
import { Capabilities } from "./Capabilities";
import { Approach } from "./Approach";
import { ProofOfWork } from "./ProofOfWork";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

export function PortfolioPage() {
  const [selectedProjectType, setSelectedProjectType] = useState<string>("");
  const [activeIdentity, setActiveIdentity] = useState(0);
  const [identityPaused, setIdentityPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || identityPaused) return;

    const timer = setInterval(() => {
      setActiveIdentity((prev) => (prev + 1) % IDENTITY_SLIDES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [identityPaused]);

  return (
    <div className="min-h-screen bg-[#16110D] text-[#F3ECE0]">
      <ScrollProgress />
      <Navbar activeIdentity={activeIdentity} />
      <main>
        <Hero
          activeIdentity={activeIdentity}
          onSelectIdentity={setActiveIdentity}
          onPauseChange={setIdentityPaused}
        />
        <HighlightStats />
        <About />
        <WorkSection />
        <Capabilities
          onSelectCapability={(projectType) =>
            setSelectedProjectType(projectType)
          }
        />
        <Approach />
        <ProofOfWork />
        <Contact selectedProjectType={selectedProjectType} />
      </main>
      <Footer />
    </div>
  );
}
