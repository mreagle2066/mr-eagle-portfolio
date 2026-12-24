"use client";

import { useEffect, useState } from "react";
import { IDENTITY_SLIDES } from "@/data/portfolio";
import { isSectionRoute, type SectionRoute } from "@/lib/sections";
import { scrollToSection } from "./SectionLink";
import { ScrollProgress } from "./ScrollProgress";
import { AmbientBackdrop } from "./AmbientBackdrop";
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

interface PortfolioPageProps {
  initialSection?: SectionRoute;
}

export function PortfolioPage({ initialSection }: PortfolioPageProps) {
  const [activeIdentity, setActiveIdentity] = useState(0);
  const [identityPaused, setIdentityPaused] = useState(false);

  useEffect(() => {
    const syncToCurrentUrl = (behavior: ScrollBehavior) => {
      const slug = window.location.pathname.replace(/^\/+|\/+$/g, "");
      if (!slug) {
        scrollToSection("top", { behavior });
        return;
      }
      if (isSectionRoute(slug)) {
        scrollToSection(slug, { behavior });
      }
    };

    if (initialSection) {
      scrollToSection(initialSection, { behavior: "smooth" });
    } else if (window.location.hash) {
      const hashTarget = window.location.hash.slice(1);
      if (isSectionRoute(hashTarget) || hashTarget === "top") {
        scrollToSection(hashTarget, {
          updateHistory: true,
          replace: true,
          behavior: "smooth",
        });
      }
    }

    const onPopState = () => syncToCurrentUrl("smooth");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [initialSection]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || identityPaused) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    // Let the top-to-bottom Hero entrance & typewriter settle before starting image rotation.
    const startDelay = setTimeout(() => {
      timer = setInterval(() => {
        setActiveIdentity((prev) => (prev + 1) % IDENTITY_SLIDES.length);
      }, 2200);
    }, 900);

    return () => {
      clearTimeout(startDelay);
      if (timer) clearInterval(timer);
    };
  }, [identityPaused]);

  return (
    <div className="relative min-h-screen bg-[#16110D] text-[#F3ECE0]">
      <AmbientBackdrop />
      <ScrollProgress />
      <Navbar activeIdentity={activeIdentity} />
      <main className="relative z-10">
        <Hero
          activeIdentity={activeIdentity}
          onSelectIdentity={setActiveIdentity}
          onPauseChange={setIdentityPaused}
        />
        <HighlightStats />
        <About />
        <WorkSection />
        <Capabilities />
        <Approach />
        <ProofOfWork />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
