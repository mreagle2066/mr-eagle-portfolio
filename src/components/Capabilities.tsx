"use client";

import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Compass,
  Handshake,
  PenTool,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { CAPABILITIES, type CapabilityItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";

const ICON_MAP: Record<CapabilityItem["iconName"], LucideIcon> = {
  Compass,
  TrendingUp,
  Users,
  PenTool,
  Workflow,
  Handshake,
};

interface CardLightConfig {
  glowX: string;
  glowY: string;
  glow: number;
  orbit: number;
  orbitClass: string;
}

const CAPABILITY_LIGHTING: CardLightConfig[] = [
  {
    glowX: "86%",
    glowY: "10%",
    glow: 0.9,
    orbit: 0,
    orbitClass: "-right-20 -top-20",
  },
  {
    glowX: "20%",
    glowY: "88%",
    glow: 0.45,
    orbit: 0.55,
    orbitClass: "-right-16 -top-16",
  },
  {
    glowX: "85%",
    glowY: "85%",
    glow: 0.85,
    orbit: 0,
    orbitClass: "-bottom-20 -right-20",
  },
  {
    glowX: "18%",
    glowY: "16%",
    glow: 0.45,
    orbit: 0.55,
    orbitClass: "-bottom-20 -right-16",
  },
  {
    glowX: "82%",
    glowY: "14%",
    glow: 0.85,
    orbit: 0,
    orbitClass: "-right-20 -top-20",
  },
  {
    glowX: "50%",
    glowY: "90%",
    glow: 0.5,
    orbit: 0.55,
    orbitClass: "-right-16 -bottom-16",
  },
];

export function Capabilities() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-[#5CC0D4]/20 bg-gradient-to-br from-[#1E4352] via-[#17323D] to-[#11262F] py-20 text-[#F3ECE0] sm:py-28"
    >
      <div aria-hidden="true" className="grain-layer" />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F3ECE0]/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-3.5 py-1.5 shadow-warm">
                <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                  Services
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#F3ECE0] sm:text-4xl lg:text-[2.75rem]">
                A full-stack view{" "}
                <span className="animate-text-shimmer bg-gradient-to-r from-[#F5C156] via-[#FFF3D6] to-[#5CC0D4] italic">
                  of growth
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#D8E7EC]/85">
              Strategy only works when narrative, community, content, and
              day-to-day execution reinforce each other.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = ICON_MAP[cap.iconName];
            const light = CAPABILITY_LIGHTING[idx % CAPABILITY_LIGHTING.length];
            const cardVars = {
              "--glow-x": light.glowX,
              "--glow-y": light.glowY,
              "--glow": String(light.glow),
              "--orbit": String(light.orbit),
              "--edge": "0.24",
            } as CSSProperties;

            return (
              <Reveal key={cap.number} delayMs={idx * 65}>
                <div
                  style={cardVars}
                  className="capability-card hover-sheen group flex h-full min-h-[17rem] flex-col rounded-[1.5rem] p-6 sm:p-7"
                >
                  <div aria-hidden="true" className="capability-glow" />
                  <div
                    aria-hidden="true"
                    className={`capability-orbit ${light.orbitClass}`}
                  />

                  <div className="relative z-10 flex flex-1 flex-col">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#F5C156]">
                        {cap.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#5CC0D4]/35 bg-[#14100C]/80 text-[#5CC0D4] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#F5C156] group-hover:bg-[#F5C156] group-hover:text-[#14100C]">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                    </div>

                    <h3 className="mt-7 font-serif text-2xl font-medium text-[#F3ECE0]">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#C8BBA8]">
                      {cap.description}
                    </p>

                    <div className="mt-auto pt-7">
                      <SectionLink
                        sectionId="contact"
                        className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/35 bg-[#14100C]/85 px-4 py-2 text-xs font-semibold text-[#F5C156] transition-all duration-200 group-hover:border-[#F5C156] group-hover:bg-[#F5C156] group-hover:text-[#14100C]"
                      >
                        <span>Start a conversation</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </SectionLink>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
