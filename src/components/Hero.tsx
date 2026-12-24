"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { IDENTITY_SLIDES, MARQUEE_TEAMS } from "@/data/portfolio";
import { SectionLink } from "./SectionLink";

const HEADLINE_ANCHOR = "Helping founders ";
const HEADLINE_LEAD = "Helping founders position, launch, and ";
const HEADLINE_ACCENT = "grow bold tech";
const HEADLINE_DOT = ".";
const TOTAL_HEADLINE_CHARS =
  HEADLINE_LEAD.length + HEADLINE_ACCENT.length + HEADLINE_DOT.length;

function TypewriterSlice({
  text,
  startOffset,
  typedCount,
  includeEndCaret = false,
}: {
  text: string;
  startOffset: number;
  typedCount: number;
  includeEndCaret?: boolean;
}) {
  const localCount = Math.max(
    0,
    Math.min(text.length, typedCount - startOffset)
  );
  const caretHere =
    typedCount >= startOffset &&
    (typedCount < startOffset + text.length ||
      (includeEndCaret && typedCount === startOffset + text.length));

  return (
    <>
      <span>{text.slice(0, localCount)}</span>
      {caretHere && (
        <span
          aria-hidden="true"
          className="relative inline-block w-0 overflow-visible align-baseline"
        >
          <span className="animate-caret inline-block h-[0.84em] w-[3px] translate-y-[0.06em] rounded-full bg-[#F5C156]" />
        </span>
      )}
      <span className="select-none opacity-0">{text.slice(localCount)}</span>
    </>
  );
}

interface HeroProps {
  activeIdentity: number;
  onSelectIdentity: (index: number) => void;
  onPauseChange: (paused: boolean) => void;
}

export function Hero({
  activeIdentity,
  onSelectIdentity,
  onPauseChange,
}: HeroProps) {
  const [scrollY, setScrollY] = useState(0);
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      if (window.innerWidth < 768) {
        setScrollY(0);
        return;
      }
      setScrollY(Math.min(window.scrollY, 500));
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setTypedCount(TOTAL_HEADLINE_CHARS);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;
    let cancelled = false;
    let count = 0;
    let direction: "forward" | "backward" = "forward";

    const step = () => {
      if (cancelled) return;

      if (direction === "forward") {
        count += 1;
        setTypedCount(count);
        if (count >= TOTAL_HEADLINE_CHARS) {
          direction = "backward";
          timeoutId = setTimeout(step, 5200);
          return;
        }
        timeoutId = setTimeout(step, 11);
      } else {
        count -= 1;
        setTypedCount(count);
        if (count <= HEADLINE_ANCHOR.length) {
          direction = "forward";
          timeoutId = setTimeout(step, 260);
          return;
        }
        timeoutId = setTimeout(step, 10);
      }
    };

    timeoutId = setTimeout(step, 20);
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  const cardShift = scrollY * -0.03;
  const backdropShift = scrollY * 0.045;
  const underlineVisible =
    typedCount >= HEADLINE_LEAD.length + HEADLINE_ACCENT.length;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#16110D] pt-12 pb-4 sm:pt-20 sm:pb-6"
    >
      {/* Subtle warm chestnut & teal atmospheric backdrop (zero-blur gradient) + grain */}
      <div
        aria-hidden="true"
        className="animate-hero-breathe pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[820px] rounded-full bg-[radial-gradient(circle,rgba(201,101,36,0.20)_0%,rgba(23,50,61,0.12)_45%,transparent_72%)]"
      />
      <div aria-hidden="true" className="grain-layer" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[1.12fr_0.88fr] md:gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="max-w-xl">
            <div
              style={{ animationDelay: "0ms" }}
              className="animate-hero-enter inline-flex items-center gap-2.5 rounded-full border border-[#5CC0D4]/30 bg-[#17323D]/75 px-3.5 py-1.5 shadow-warm"
            >
              <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BCE4ED]">
                MARKETING &amp; GROWTH STRATEGIST
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-[#F3ECE0] sm:text-5xl lg:text-[3.65rem]">
              <span className="sr-only">
                Helping founders position, launch, and grow bold tech.
              </span>
              <span aria-hidden="true">
                <TypewriterSlice
                  text={HEADLINE_LEAD}
                  startOffset={0}
                  typedCount={typedCount}
                />
                <span className="whitespace-nowrap">
                  <span className="relative inline-block italic text-[#5CC0D4]">
                    <TypewriterSlice
                      text={HEADLINE_ACCENT}
                      startOffset={HEADLINE_LEAD.length}
                      typedCount={typedCount}
                    />
                    <svg
                      viewBox="0 0 260 18"
                      fill="none"
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-1.5 left-0 w-full transition-opacity duration-300 ${
                        underlineVisible ? "opacity-100" : "opacity-0"
                      }`}
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 12.5C64 4.5 162 2.5 257 10.5"
                        stroke="#C96524"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        className={
                          underlineVisible ? "animate-underline-draw" : ""
                        }
                      />
                    </svg>
                  </span>
                  <TypewriterSlice
                    text={HEADLINE_DOT}
                    startOffset={HEADLINE_LEAD.length + HEADLINE_ACCENT.length}
                    typedCount={typedCount}
                    includeEndCaret
                  />
                </span>
              </span>
            </h1>

            <div
              style={{ animationDelay: "440ms" }}
              className="animate-hero-enter mt-8 flex flex-wrap items-center gap-4"
            >
              <SectionLink
                sectionId="contact"
                className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-[#F5C156] px-6 py-3.5 text-sm font-semibold text-[#14100C] shadow-warm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C96524] hover:text-[#FFF7EB]"
              >
                Work with me
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </SectionLink>
              <SectionLink
                sectionId="work"
                className="group inline-flex items-center gap-2 rounded-full border border-[#F3ECE0]/22 bg-[#241C15] px-6 py-3.5 text-sm font-medium text-[#F3ECE0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5CC0D4] hover:bg-[#17323D]"
              >
                Explore my work
                <ArrowDownRight className="h-4 w-4 text-[#F5C156] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </SectionLink>
            </div>
          </div>

          {/* Right Column (enters after Hero headline completes top-to-bottom sequence) */}
          <div
            style={{ animationDelay: "660ms" }}
            className="animate-hero-enter relative mx-auto w-full max-w-[440px] md:ml-auto md:mr-0"
            onMouseEnter={() => onPauseChange(true)}
            onMouseLeave={() => onPauseChange(false)}
          >
            {/* Tight wrapper so orbital arcs, offset brown frame & badges hug ONLY the square portrait */}
            <div className="relative my-5 sm:my-0">
              {/* Top availability badge with live pulse & subtle float */}
              <div
                style={{ transform: `translate3d(0, ${cardShift}px, 0)` }}
                className="absolute -top-3.5 left-4 z-20 will-change-transform sm:-top-4 sm:left-6"
              >
                <div className="animate-float-gentle inline-flex items-center gap-2 rounded-full border border-[#5CC0D4]/35 bg-[#17323D] px-3.5 py-1.5 shadow-warm sm:px-4">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
                  </span>
                  <span className="text-xs font-medium text-[#F3ECE0]">
                    Available for the right build
                  </span>
                </div>
              </div>

              {/* Dual-layer animated SVG orbital arc halo behind portrait */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                fill="none"
                className="animate-orbit-tilt pointer-events-none absolute -inset-6 z-0 h-[calc(100%+3rem)] w-[calc(100%+3rem)] opacity-75 sm:-inset-8 sm:h-[calc(100%+4rem)] sm:w-[calc(100%+4rem)]"
              >
                <ellipse
                  cx="250"
                  cy="250"
                  rx="236"
                  ry="168"
                  stroke="rgba(245, 193, 86, 0.24)"
                  strokeWidth="1"
                />
                <ellipse
                  cx="250"
                  cy="250"
                  rx="236"
                  ry="168"
                  stroke="#F5C156"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  className="animate-orbit-streak"
                />
                <ellipse
                  cx="250"
                  cy="250"
                  rx="202"
                  ry="236"
                  stroke="rgba(92, 192, 212, 0.18)"
                  strokeWidth="1"
                />
                <ellipse
                  cx="250"
                  cy="250"
                  rx="202"
                  ry="236"
                  stroke="#5CC0D4"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="animate-orbit-streak-reverse"
                />
              </svg>

              {/* Burnt sienna & golden amber offset frame tightly sized to portrait */}
              <div
                aria-hidden="true"
                style={{
                  transform: `translate3d(0, ${backdropShift}px, 0)`,
                }}
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 left-2.5 top-2.5 rounded-[2rem] border border-[#F5C156]/35 bg-gradient-to-br from-[#B55014] to-[#7A350B] will-change-transform sm:-bottom-5 sm:-right-5 sm:left-5 sm:top-5"
              />

              {/* Main rounded square rotating showcase */}
              <div
                style={{ transform: `translate3d(0, ${cardShift}px, 0)` }}
                className="relative z-10 aspect-square overflow-hidden rounded-[2rem] border border-[#F5C156]/35 bg-[#110D0A] shadow-warm-lg will-change-transform"
              >
                {IDENTITY_SLIDES.map((slide, index) => {
                  const isActive = index === activeIdentity;
                  return (
                    <img
                      key={slide.src}
                      src={slide.src}
                      alt={slide.alt}
                      aria-hidden={!isActive}
                      fetchPriority={index === 0 ? "high" : "low"}
                      decoding={index === 0 ? "sync" : "async"}
                      className={`absolute inset-0 h-full w-full object-cover ${slide.objectPosition} transition-all duration-500 ease-in-out ${
                        isActive
                          ? "opacity-100 scale-100"
                          : "pointer-events-none opacity-0 scale-[1.03]"
                      }`}
                    />
                  );
                })}

                {/* Top-right identity switcher pill */}
                <div className="absolute right-4 top-4 z-20 flex items-center gap-1 rounded-full border border-[#F3ECE0]/20 bg-[#14100C]/80 p-1 backdrop-blur-sm">
                  {IDENTITY_SLIDES.map((slide, index) => {
                    const isActive = index === activeIdentity;
                    return (
                      <button
                        key={slide.name}
                        type="button"
                        onClick={() => onSelectIdentity(index)}
                        aria-label={`Show ${slide.name}`}
                        aria-pressed={isActive}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 ${
                          isActive
                            ? "bg-[#F5C156] text-[#14100C]"
                            : "text-[#F3ECE0]/80 hover:text-[#F3ECE0]"
                        }`}
                      >
                        {slide.name}
                      </button>
                    );
                  })}
                </div>

                {/* Subtle editorial gradient overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#110D0A]/92 via-[#110D0A]/45 to-transparent p-6 pb-8 pt-16 sm:p-7">
                  <p className="font-serif text-xl font-medium italic text-[#F3ECE0] sm:text-2xl">
                    Believe actions.
                  </p>
                  <p className="mt-1 text-xs font-medium tracking-wide text-[#C8BBA8] sm:text-sm">
                    Positioning ideas into momentum.
                  </p>
                </div>
              </div>

              {/* Lower badge anchored to bottom-right with subtle out-of-phase float */}
              <div
                style={{ transform: `translate3d(0, ${cardShift}px, 0)` }}
                className="absolute -bottom-3.5 right-4 z-20 will-change-transform sm:-bottom-4 sm:right-6"
              >
                <div
                  style={{ animationDelay: "-2.75s" }}
                  className="animate-float-gentle inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#241C15] px-3.5 py-1.5 shadow-warm sm:px-4 sm:py-2"
                >
                  <span className="h-2 w-2 rounded-full bg-[#C96524]" />
                  <span className="text-xs font-semibold tracking-wide text-[#F3ECE0]">
                    Position · Build · Grow
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal scrolling brand strip (enters last in top-to-bottom Hero flow) */}
      <div
        style={{ animationDelay: "800ms" }}
        className="animate-hero-enter relative mt-10 overflow-hidden border-y border-[#F5C156]/30 bg-gradient-to-r from-[#17323D] via-[#1E4352] to-[#17323D] py-5 shadow-warm sm:mt-20"
      >
        <div aria-hidden="true" className="grain-layer" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#17323D] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#17323D] to-transparent sm:w-24"
        />
        <div className="overflow-hidden">
          <div className="animate-marquee items-center">
            {[...MARQUEE_TEAMS, ...MARQUEE_TEAMS].map((team, index) => (
              <div key={`${team}-${index}`} className="flex items-center px-3">
                <div className="inline-flex items-center gap-3 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-5 py-2 shadow-warm transition-colors duration-200 hover:border-[#F5C156]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#F5C156]"
                  />
                  <span className="whitespace-nowrap font-serif text-sm font-medium tracking-wide text-[#F3ECE0] sm:text-base">
                    {team}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
