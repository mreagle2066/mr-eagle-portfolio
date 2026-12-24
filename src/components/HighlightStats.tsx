"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { HERO_STATS } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";

function AnimatedStatValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !match || hasAnimated) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setHasAnimated(true);

        const duration = 900;
        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * target));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        setDisplay(0);
        requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated, match, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {match ? `${display}${suffix}` : value}
    </span>
  );
}

export function HighlightStats() {
  return (
    <section
      aria-label="Track record and focus"
      className="relative overflow-hidden border-y border-[#F5C156]/25 bg-gradient-to-br from-[#8F3D0E] via-[#7A330B] to-[#5B2406] py-12 text-[#FFF7EB] sm:py-20"
    >
      <div aria-hidden="true" className="grain-layer" />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-3.5 py-1.5 shadow-warm">
                <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                  Track Record &amp; Focus
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#FFF7EB] sm:text-4xl">
                Built across teams,{" "}
                <span className="animate-text-shimmer bg-gradient-to-r from-[#F5C156] via-[#FFF3D6] to-[#5CC0D4] italic">
                  lanes, and years
                </span>
                .
              </h2>
            </div>

            <SectionLink
              sectionId="contact"
              className="btn-sheen group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-[#F5C156] px-7 py-3.5 text-sm font-semibold text-[#14100C] shadow-warm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7EB] md:self-auto"
            >
              Start Your Campaign
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </SectionLink>
          </div>
        </Reveal>

        <Reveal delayMs={100} variant="scale">
          <div className="mt-10 grid gap-px overflow-hidden rounded-[1.75rem] border border-[#F5C156]/35 bg-[#F5C156]/25 shadow-warm-lg sm:grid-cols-3">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.title}
                className="corner-marks card-surface group relative flex flex-col justify-between p-7 transition-colors duration-300 hover:bg-[#1E1712] sm:p-9"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8BBA8]/65">
                  0{idx + 1}
                </span>
                <p className="mt-5 font-serif text-5xl font-semibold leading-none tracking-tight text-[#F5C156] sm:text-[4rem]">
                  <AnimatedStatValue value={stat.value} />
                </p>
                <div className="mt-5">
                  <p className="text-lg font-semibold text-[#F3ECE0] sm:text-xl">
                    {stat.title}
                  </p>
                  <p className="mt-1 text-sm text-[#BCE4ED]/85">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
