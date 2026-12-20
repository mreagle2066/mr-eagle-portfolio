"use client";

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

const ICON_MAP: Record<CapabilityItem["iconName"], LucideIcon> = {
  Compass,
  TrendingUp,
  Users,
  PenTool,
  Workflow,
  Handshake,
};

interface CapabilitiesProps {
  onSelectCapability?: (projectType: string) => void;
}

export function Capabilities({ onSelectCapability }: CapabilitiesProps) {
  return (
    <section
      id="capabilities"
      className="border-t border-[#5CC0D4]/20 bg-gradient-to-br from-[#1E4352] via-[#17323D] to-[#11262F] py-20 text-[#F3ECE0] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F3ECE0]/15 pb-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-3.5 py-1.5 shadow-warm">
                <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                  Capabilities
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#F3ECE0] sm:text-4xl lg:text-[2.75rem]">
                A full-stack view{" "}
                <span className="italic text-[#F5C156]">of growth</span>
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
            return (
              <Reveal key={cap.number} delayMs={idx * 55}>
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F5C156]/25 bg-[#14100C] text-[#F3ECE0] shadow-warm-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5C156]/75">
                  <div className="h-1.5 w-full bg-[#F5C156]" />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-full bg-[#F5C156] px-2.5 font-serif text-xs font-semibold text-[#14100C]">
                        {cap.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#5CC0D4]/35 bg-[#17323D] text-[#BCE4ED] transition-colors duration-300 group-hover:border-[#F5C156] group-hover:bg-[#F5C156] group-hover:text-[#14100C]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-medium text-[#F3ECE0]">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#C8BBA8]">
                      {cap.description}
                    </p>

                    <div className="mt-auto pt-7">
                      <a
                        href="#contact"
                        onClick={() =>
                          onSelectCapability?.(cap.projectTypeOption)
                        }
                        className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/40 bg-[#1D1610] px-4 py-2 text-xs font-semibold text-[#F5C156] transition-all duration-200 group-hover:border-[#F5C156] group-hover:bg-[#F5C156] group-hover:text-[#14100C]"
                      >
                        <span>Start a conversation</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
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
