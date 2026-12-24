import { EXPERIENCES } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function WorkSection() {
  return (
    <section
      id="work"
      className="relative overflow-hidden border-b border-[#F5C156]/20 bg-gradient-to-br from-[#8F3D0E] via-[#7A330B] to-[#5B2406] py-20 text-[#FFF7EB] sm:py-28"
    >
      <div aria-hidden="true" className="grain-layer" />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#FFF7EB]/18 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-3.5 py-1.5 shadow-warm">
                <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                  My Experience
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#FFF7EB] sm:text-4xl lg:text-[2.75rem]">
                The work{" "}
                <span className="animate-text-shimmer bg-gradient-to-r from-[#F5C156] via-[#FFF3D6] to-[#5CC0D4] italic">
                  behind the profile
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#FFF7EB]/88 sm:text-base">
              A career across marketing, growth, operations, community, and
              business development — built around making ambitious teams easier
              to understand and harder to ignore.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((item, idx) => {
            const isFeaturedCurrent = idx === 0;
            const focusTags = item.focus
              .split("·")
              .map((tag) => tag.trim())
              .filter(Boolean);

            return (
              <Reveal
                key={item.number}
                delayMs={idx * 60}
                className={
                  isFeaturedCurrent ? "md:col-span-2 lg:col-span-3" : ""
                }
              >
                <article
                  className={`hover-sheen card-surface group relative flex h-full flex-col overflow-hidden rounded-3xl text-[#F3ECE0] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
                    isFeaturedCurrent
                      ? "border-trace border border-[#F5C156]/35"
                      : "corner-marks border border-[#F5C156]/25 hover:border-[#F5C156]/70"
                  }`}
                >
                  {/* Subtle per-card spotlight wash */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      isFeaturedCurrent
                        ? "bg-[radial-gradient(50%_65%_at_18%_10%,rgba(92,192,212,0.12),transparent_65%),radial-gradient(45%_55%_at_90%_85%,rgba(245,193,86,0.09),transparent_68%)] opacity-85 group-hover:opacity-100"
                        : "bg-[radial-gradient(65%_55%_at_90%_0%,rgba(245,193,86,0.09),transparent_70%)] opacity-60 group-hover:opacity-100"
                    }`}
                  />

                  <div
                    className={`relative z-10 flex flex-1 flex-col ${
                      isFeaturedCurrent ? "p-7 sm:p-9 lg:p-10" : "p-6 sm:p-7"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-full bg-[#F5C156] px-2.5 font-serif text-xs font-semibold text-[#14100C]">
                          {item.number}
                        </span>
                        {isFeaturedCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5CC0D4]/40 bg-[#17323D] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BCE4ED]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                            Current Role
                          </span>
                        )}
                      </div>
                      <span className="rounded-full border border-[#F3ECE0]/14 bg-[#1D1610] px-3 py-1 text-[11px] font-medium text-[#C8BBA8]">
                        {item.period}
                      </span>
                    </div>

                    <div
                      className={
                        isFeaturedCurrent
                          ? "mt-7 grid gap-6 lg:grid-cols-[0.95fr_1.45fr] lg:items-end"
                          : "mt-6"
                      }
                    >
                      <div>
                        <h3
                          className={`font-serif font-medium tracking-tight text-[#F3ECE0] transition-colors duration-300 group-hover:text-[#FFF7EB] ${
                            isFeaturedCurrent
                              ? "text-3xl sm:text-4xl"
                              : "text-2xl"
                          }`}
                        >
                          {item.client}
                        </h3>
                        <p
                          className={`font-semibold text-[#F5C156] ${
                            isFeaturedCurrent
                              ? "mt-1.5 text-base"
                              : "mt-1 text-sm"
                          }`}
                        >
                          {item.role}
                        </p>
                      </div>

                      {item.description && (
                        <p
                          className={`leading-relaxed text-[#C8BBA8] ${
                            isFeaturedCurrent
                              ? "text-sm sm:text-base"
                              : "mt-4 text-sm"
                          }`}
                        >
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-auto pt-6">
                      <div className="flex flex-wrap gap-2 border-t border-[#F3ECE0]/12 pt-4">
                        {focusTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#5CC0D4]/32 bg-[#17323D] px-3 py-1 text-[11px] font-medium text-[#BCE4ED] transition-colors duration-200 group-hover:border-[#5CC0D4]/55"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
