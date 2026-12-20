import { CheckCircle2 } from "lucide-react";
import {
  ABOUT_FOCUS_POINTS,
  ABOUT_PRINCIPLES,
  BRAND,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      className="border-y border-[#5CC0D4]/20 bg-gradient-to-br from-[#1E4352] via-[#17323D] to-[#11262F] py-20 text-[#F3ECE0] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            {/* Left side: Henry Raymond identity card */}
            <div className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-3xl border border-[#F5C156]/30 bg-[#14100C] shadow-warm-lg">
                <div className="h-1.5 w-full bg-[#F5C156]" />
                <div className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#F5C156]/75 bg-[#1D1610]">
                      <img
                        src={BRAND.portraitImage}
                        alt="Henry Raymond — LinkedIn & Substack portrait"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5C156]">
                        Behind the moniker
                      </p>
                      <p className="mt-0.5 font-serif text-xl font-medium text-[#F3ECE0]">
                        {BRAND.realName}
                      </p>
                      <p className="text-xs text-[#C8BBA8]">
                        {BRAND.name} · {BRAND.handle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 border-t border-[#F3ECE0]/12 pt-4 text-sm leading-relaxed text-[#C8BBA8]">
                    Writing &amp; leadership on LinkedIn and Substack as Henry
                    Raymond; building in Web3 as Mr Eagle.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#5CC0D4]/40 bg-[#17323D] px-3 py-1 text-xs font-medium text-[#BCE4ED]">
                      Web3 Growth Strategist
                    </span>
                    <span className="rounded-full border border-[#F5C156]/25 bg-[#1D1610] px-3 py-1 text-xs font-medium text-[#F5C156]">
                      Positioning · GTM · Growth
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Editorial story + 4 focus points */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-3.5 py-1.5 shadow-warm">
                <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                  About
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#F3ECE0] sm:text-4xl lg:text-[2.75rem]">
                I build for teams that are shaping{" "}
                <span className="italic text-[#F5C156]">what comes next</span>.
              </h2>

              <div className="mt-7 space-y-5 text-base leading-relaxed text-[#D8E7EC]/88">
                <p>
                  I am <span className="font-medium text-[#F3ECE0]">Mr Eagle</span>{" "}
                  (<span className="font-medium text-[#F5C156]">{BRAND.realName}</span>), a
                  Web3 marketer focused on the work between a good product and
                  the people who need to believe in it. My lane sits at the
                  intersection of positioning, go-to-market, growth, community,
                  and content.
                </p>
                <p>
                  From C-suite leadership to hands-on community and
                  partnerships, I bridge high-level strategy with daily
                  execution — turning ambitious Web3 products into brands people
                  actually back.
                </p>
              </div>

              <div className="mt-9 border-t border-[#F3ECE0]/15 pt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5C156]">
                  Core focus
                </p>
                <ul className="mt-4 grid gap-3.5 sm:grid-cols-2">
                  {ABOUT_FOCUS_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl border border-[#F5C156]/22 bg-[#14100C] p-4 text-sm leading-relaxed text-[#F3ECE0] shadow-warm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5C156]/60"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5CC0D4]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three Principle Cards */}
        <Reveal delayMs={120}>
          <div className="mt-16 grid gap-6 border-t border-[#F3ECE0]/15 pt-12 md:grid-cols-3">
            {ABOUT_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F5C156]/25 bg-[#14100C] shadow-warm-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5C156]/70"
              >
                <div className="h-1.5 w-full bg-[#C96524]" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-full bg-[#F5C156] px-2.5 font-serif text-xs font-semibold text-[#14100C]">
                      {principle.number}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BCE4ED]/75">
                      Ethos
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium text-[#F3ECE0]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C8BBA8]">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
