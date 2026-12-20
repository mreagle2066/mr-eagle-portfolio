import { ArrowRight } from "lucide-react";
import { HERO_STATS } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";

export function HighlightStats() {
  return (
    <section
      aria-label="Track record and focus"
      className="border-y border-[#F5C156]/20 bg-gradient-to-br from-[#8F3D0E] via-[#7A330B] to-[#5B2406] py-16 text-[#FFF7EB] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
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
                <span className="italic text-[#F5C156]">lanes, and years</span>.
              </h2>
            </div>

            <SectionLink
              sectionId="contact"
              className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-[#F5C156] px-7 py-3.5 text-sm font-semibold text-[#14100C] shadow-warm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7EB] md:self-auto"
            >
              Start Your Campaign
              <ArrowRight className="h-4 w-4" />
            </SectionLink>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {HERO_STATS.map((stat, idx) => (
            <Reveal key={stat.title} delayMs={idx * 80} variant="scale">
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F5C156]/25 bg-[#14100C] text-[#F3ECE0] shadow-warm-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5C156]/70">
                <div className="h-1.5 w-full bg-[#3B6D7E]" />
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="font-serif text-5xl font-semibold leading-none tracking-tight text-[#F5C156] sm:text-[3.75rem]">
                    {stat.value}
                  </p>
                  <p className="mt-4 text-lg font-semibold text-[#F3ECE0] sm:text-xl">
                    {stat.title}
                  </p>
                  <p className="mt-1.5 text-sm text-[#BCE4ED]/85">
                    {stat.label}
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
