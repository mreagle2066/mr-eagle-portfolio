import { APPROACH_PILLARS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Approach() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden border-y border-[#F5C156]/20 bg-gradient-to-br from-[#8F3D0E] via-[#7E350B] to-[#682A08] py-20 text-[#FFF7EB] sm:py-28"
    >
      <div aria-hidden="true" className="grain-layer" />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#16110D] px-3.5 py-1.5 shadow-warm">
              <span className="h-2 w-2 rounded-full bg-[#5CC0D4]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                Approach
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#FFF7EB] sm:text-4xl lg:text-[2.75rem]">
              Good marketing should feel like{" "}
              <span className="animate-text-shimmer bg-gradient-to-r from-[#F5C156] via-[#FFF3D6] to-[#5CC0D4] italic">
                momentum
              </span>
              .
            </h2>
          </div>
        </Reveal>

        <Reveal delayMs={100} variant="scale">
          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.75rem] border border-[#F5C156]/35 bg-[#F5C156]/25 shadow-warm-lg md:grid-cols-3">
            {APPROACH_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="corner-marks card-surface group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-[#1E1712] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-full bg-[#F5C156] px-2.5 font-serif text-xs font-semibold text-[#14100C]">
                    {pillar.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BCE4ED]/80">
                    Principle
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-2xl font-medium text-[#F3ECE0] transition-colors duration-200 group-hover:text-[#F5C156]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C8BBA8]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
