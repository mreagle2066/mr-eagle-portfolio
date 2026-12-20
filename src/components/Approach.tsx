import { APPROACH_PILLARS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Approach() {
  return (
    <section
      id="approach"
      className="border-y border-[#F5C156]/20 bg-gradient-to-br from-[#8F3D0E] via-[#7E350B] to-[#682A08] py-20 text-[#FFF7EB] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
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
              <span className="italic text-[#F5C156]">momentum</span>.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {APPROACH_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.number} delayMs={idx * 90} variant="scale">
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F5C156]/25 bg-[#16110D] text-[#F3ECE0] shadow-warm-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5C156]/70">
                <div className="h-1.5 w-full bg-[#3B6D7E]" />
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-full bg-[#F5C156] px-2.5 font-serif text-xs font-semibold text-[#14100C]">
                      {pillar.number}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BCE4ED]/80">
                      Principle
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-medium text-[#F3ECE0]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C8BBA8]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
