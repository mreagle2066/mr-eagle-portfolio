"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  X,
} from "lucide-react";
import { BRAND, POW_SLOTS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ProofOfWork() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; scrollLeft: number } | null>(null);
  const movedRef = useRef(false);

  const total = POW_SLOTS.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const cards = Array.from(
        track.querySelectorAll<HTMLElement>("[data-pow-card]")
      );
      if (cards.length === 0) return;

      const trackLeft = track.scrollLeft;
      let closestIdx = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft - trackLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIdx = index;
        }
      });

      setActiveIndex(closestIdx);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % total
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, total]);

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(total - 1, index));
    const targetCard = track.querySelectorAll<HTMLElement>("[data-pow-card]")[
      clamped
    ];
    if (!targetCard) return;

    track.scrollTo({
      left: targetCard.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    setIsDragging(true);
    movedRef.current = false;
    dragStartRef.current = {
      x: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!isDragging || !track || !dragStartRef.current) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const delta = x - dragStartRef.current.x;
    if (Math.abs(delta) > 6) movedRef.current = true;
    track.scrollLeft = dragStartRef.current.scrollLeft - delta * 1.2;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const activeLightboxSlot =
    lightboxIndex !== null ? POW_SLOTS[lightboxIndex] : null;

  return (
    <section
      id="proof-of-work"
      className="relative overflow-hidden border-b border-[#5CC0D4]/20 bg-gradient-to-br from-[#1E4352] via-[#17323D] to-[#11262F] py-20 text-[#F3ECE0] sm:py-28"
    >
      <div aria-hidden="true" className="grain-layer" />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 border-b border-[#F3ECE0]/15 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-3.5 py-1.5 shadow-warm">
                <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                  Proof of Work · Selected Receipts
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#F3ECE0] sm:text-4xl lg:text-[2.75rem]">
                The receipts{" "}
                <span className="animate-text-shimmer bg-gradient-to-r from-[#F5C156] via-[#FFF3D6] to-[#5CC0D4] italic">
                  behind the work
                </span>
                .
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#D8E7EC]/88">
                Real snapshots across positioning, GTM launches, community
                growth, partnerships, and content execution. Swipe or click any
                card to inspect full size.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={BRAND.telegramPowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-[#F5C156] px-6 py-3.5 text-sm font-semibold text-[#14100C] shadow-warm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7EB]"
              >
                View my PoW on TG
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous proof of work"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5C156]/35 bg-[#14100C] text-[#F3ECE0] shadow-warm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5C156] hover:bg-[#F5C156] hover:text-[#14100C] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-[#14100C]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex + 1)}
                  disabled={activeIndex === total - 1}
                  aria-label="Next proof of work"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5C156]/35 bg-[#14100C] text-[#F3ECE0] shadow-warm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5C156] hover:bg-[#F5C156] hover:text-[#14100C] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-[#14100C]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Carousel Track */}
        <div className="relative mt-10">
          <div
            ref={trackRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            className={`no-scrollbar relative flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {POW_SLOTS.map((slot, idx) => (
              <article
                key={slot.number}
                data-pow-card
                className="card-surface group flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-[#F5C156]/25 text-[#F3ECE0] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#F5C156]/75 sm:w-[350px]"
              >
                {slot.imageSrc && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!movedRef.current) setLightboxIndex(idx);
                    }}
                    className="relative m-3 mb-0 flex h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[#F5C156]/15 bg-[radial-gradient(circle_at_50%_30%,rgba(245,193,86,0.08),transparent_68%),#14100C] p-2.5 focus:outline-none"
                    aria-label={`Enlarge ${slot.title} screenshot`}
                  >
                    <img
                      src={slot.imageSrc}
                      alt={`${slot.category} — ${slot.title}`}
                      draggable={false}
                      loading={idx < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full rounded-xl object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                    />
                    <span className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5C156]/30 bg-[#14100C]/85 text-[#F5C156] opacity-95 backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </button>
                )}

                <div className="flex flex-1 flex-col p-5 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-[#F5C156] px-2 font-serif text-[11px] font-semibold text-[#14100C]">
                      {slot.number}
                    </span>
                    <span className="truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BCE4ED]">
                      {slot.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-[#F3ECE0]">
                    {slot.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#C8BBA8]">
                    {slot.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Carousel Indicators & Counter */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3ECE0]/15 pt-5">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Proof of work slides"
            >
              {POW_SLOTS.map((slot, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slot.number}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Go to slide ${idx + 1}: ${slot.title}`}
                    onClick={() => scrollToSlide(idx)}
                    className="group/tab flex items-center px-0.5 py-2 focus:outline-none"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "w-7 bg-[#F5C156]"
                          : "w-3 bg-[#F3ECE0]/28 group-hover/tab:bg-[#F5C156]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-[#D8E7EC]/80">
              <span>Click any screenshot to enlarge</span>
              <span className="font-serif text-sm font-semibold text-[#F5C156]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for full-size screenshot reading */}
      {activeLightboxSlot?.imageSrc && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#110D0A]/92 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxSlot.title}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#F5C156]/30 bg-[#1D1610] p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-4 px-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5C156]">
                  {activeLightboxSlot.number} · {activeLightboxSlot.category}
                </p>
                <p className="mt-0.5 font-serif text-lg font-medium text-[#F3ECE0]">
                  {activeLightboxSlot.title}
                </p>
                <p className="mt-1 text-xs text-[#C8BBA8]">
                  {activeLightboxSlot.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F3ECE0]/20 text-[#F3ECE0] transition-colors hover:border-[#F5C156] hover:text-[#F5C156]"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#110D0A] p-2">
              <img
                src={activeLightboxSlot.imageSrc}
                alt={activeLightboxSlot.title}
                className="max-h-[68vh] w-auto rounded-xl object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + total) % total)
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#F3ECE0]/20 bg-[#14100C] px-4 py-2 text-xs font-medium text-[#F3ECE0] transition-colors hover:border-[#F5C156] hover:text-[#F5C156]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous
              </button>

              <span className="font-serif text-xs font-semibold text-[#C8BBA8]">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % total)}
                className="inline-flex items-center gap-2 rounded-full border border-[#F3ECE0]/20 bg-[#14100C] px-4 py-2 text-xs font-medium text-[#F3ECE0] transition-colors hover:border-[#F5C156] hover:text-[#F5C156]"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
