"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND, IDENTITY_SLIDES } from "@/data/portfolio";
import type { ScrollTarget } from "@/lib/sections";
import { SectionLink } from "./SectionLink";

const NAV_LINKS: ReadonlyArray<{ label: string; sectionId: ScrollTarget }> = [
  { label: "About", sectionId: "about" },
  { label: "Work", sectionId: "work" },
  { label: "Services", sectionId: "services" },
  { label: "Proof of Work", sectionId: "proof-of-work" },
  { label: "Contact", sectionId: "contact" },
];

interface NavbarProps {
  activeIdentity: number;
}

export function Navbar({ activeIdentity }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sectionIds = [
      "about",
      "work",
      "services",
      "proof-of-work",
      "contact",
    ];
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentSlide = IDENTITY_SLIDES[activeIdentity];

  return (
    <header
      style={{
        backgroundColor: scrolled
          ? "var(--bg-nav-scrolled)"
          : "var(--bg-nav-idle)",
      }}
      className={`sticky top-0 z-50 w-full border-b border-[#F3ECE0]/12 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "shadow-warm" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 sm:px-8">
        <SectionLink
          sectionId="top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Mr Eagle / Henry Raymond home"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#F5C156]/40 bg-[#241C15] transition-transform duration-300 group-hover:scale-105">
            {IDENTITY_SLIDES.map((slide, index) => {
              const isActive = index === activeIdentity;
              return (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 h-full w-full object-cover ${slide.objectPosition} transition-opacity duration-500 ease-in-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              );
            })}
          </div>
          <div className="min-w-[144px]">
            <div
              key={currentSlide.name}
              className="animate-identity-enter flex flex-col"
            >
              <span className="font-serif text-lg font-semibold leading-none tracking-tight text-[#F3ECE0] whitespace-nowrap">
                {currentSlide.name}
              </span>
              <span className="mt-0.5 text-[11px] font-medium tracking-wide text-[#C8BBA8] whitespace-nowrap">
                {currentSlide.subtitle}
              </span>
            </div>
          </div>
        </SectionLink>

        <nav
          className="hidden items-center gap-4 md:flex lg:gap-6 xl:gap-7"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <SectionLink
                key={link.sectionId}
                sectionId={link.sectionId}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#F3ECE0]"
                    : "text-[#C8BBA8] hover:text-[#F5C156]"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#5CC0D4] transition-all duration-300 ${
                    isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </SectionLink>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <SectionLink
            sectionId="contact"
            className="hidden items-center gap-2 rounded-full border border-[#5CC0D4]/30 bg-[#17323D]/70 px-3 py-1.5 text-[11px] font-medium text-[#BCE4ED] transition-colors hover:border-[#5CC0D4] lg:inline-flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
            </span>
            Available
          </SectionLink>
          <a
            href={BRAND.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F5C156] px-5 py-2.5 text-sm font-semibold text-[#14100C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C96524] hover:text-[#FFF7EB]"
          >
            Book a call
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3ECE0]/16 bg-[#241C15] text-[#F3ECE0] transition-colors hover:border-[#F5C156] hover:text-[#F5C156] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#F3ECE0]/12 bg-[#1D1610] px-6 py-5 shadow-warm md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <SectionLink
                key={link.sectionId}
                sectionId={link.sectionId}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#F3ECE0] transition-colors hover:bg-[#2A2018]"
              >
                {link.label}
              </SectionLink>
            ))}
            <a
              href={BRAND.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#F5C156] px-5 py-3 text-sm font-semibold text-[#14100C] transition-colors hover:bg-[#C96524] hover:text-[#FFF7EB]"
            >
              Book a call
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
