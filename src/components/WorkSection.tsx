import { EXPERIENCES } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function WorkSection() {
  return (
    <section
      id="work"
      className="border-b border-[#F5C156]/20 bg-gradient-to-br from-[#8F3D0E] via-[#7A330B] to-[#5B2406] py-20 text-[#FFF7EB] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-3.5 py-1.5 shadow-warm">
              <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                My Experience
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#FFF7EB] sm:text-4xl lg:text-[2.75rem]">
              The work{" "}
              <span className="italic text-[#F5C156]">behind the profile</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#FFF7EB]/88">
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
                delayMs={idx * 55}
                className={
                  isFeaturedCurrent ? "md:col-span-2 lg:col-span-3" : ""
                }
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F5C156]/25 bg-[#14100C] text-[#F3ECE0] shadow-warm-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5C156]/75">
                  <div className="h-1.5 w-full bg-[#3B6D7E]" />
                  <div
                    className={`flex flex-1 flex-col ${
                      isFeaturedCurrent ? "p-6 sm:p-8 lg:p-9" : "p-6 sm:p-7"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-full bg-[#F5C156] px-2.5 font-serif text-xs font-semibold text-[#14100C]">
                          {item.number}
                        </span>
                        {isFeaturedCurrent && (
                          <span className="rounded-full border border-[#5CC0D4]/40 bg-[#17323D] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BCE4ED]">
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
                          ? "mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.45fr] lg:items-end"
                          : "mt-5"
                      }
                    >
                      <div>
                        <h3
                          className={`font-serif font-medium tracking-tight text-[#F3ECE0] ${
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
                            className="rounded-full border border-[#5CC0D4]/32 bg-[#17323D] px-3 py-1 text-[11px] font-medium text-[#BCE4ED]"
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
