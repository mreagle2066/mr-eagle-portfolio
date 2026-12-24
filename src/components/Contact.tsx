import { ArrowUpRight, Calendar, Mail } from "lucide-react";
import {
  BRAND,
  SOCIAL_LINKS,
  type SocialLinkItem,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";

function SocialIcon({ id }: { id: SocialLinkItem["id"] }) {
  switch (id) {
    case "discord":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "substack":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]" aria-hidden="true">
          <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
        </svg>
      );
  }
}

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#F5C156]/20 bg-gradient-to-br from-[#8F3D0E] via-[#7A330B] to-[#5B2406] py-20 text-[#FFF7EB] sm:py-28"
    >
      <div aria-hidden="true" className="grain-layer" />
      <div className="relative mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal variant="scale">
          <div className="card-surface border-trace overflow-hidden rounded-[2rem] border border-[#F5C156]/35 text-[#F3ECE0]">
            <div className="px-6 py-12 sm:px-12 sm:py-16 lg:px-14">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#5CC0D4]/35 bg-[#17323D] px-4 py-1.5 shadow-warm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BCE4ED]">
                    Direct Line · No Long Forms
                  </span>
                </div>

                <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#F3ECE0] sm:text-5xl lg:text-[3.25rem]">
                  The next breakout product{" "}
                  <span className="animate-text-shimmer bg-gradient-to-r from-[#F5C156] via-[#FFF3D6] to-[#5CC0D4] italic">
                    could be yours
                  </span>
                  .
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#C8BBA8] sm:text-lg">
                  Let&apos;s sharpen your positioning, build real community
                  momentum, and put your product in the spotlight. Choose how you
                  want to start.
                </p>
              </div>

              {/* Two tactile choice cards */}
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                <a
                  href={BRAND.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="choice-card hover-sheen group flex flex-col justify-between rounded-[1.5rem] p-6 text-left sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#F5C156] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#14100C]">
                        Fastest
                      </span>
                      <span className="font-mono text-xs text-[#C8BBA8]/75">
                        01
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#F3ECE0]">
                      Send a Message on Telegram
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C8BBA8]">
                      Drop what you&apos;re building and where growth feels
                      stuck — direct, async, and zero friction.
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="grid grid-cols-3 divide-x divide-[#F3ECE0]/12 border-y border-[#F3ECE0]/12 py-3 text-center text-[11px] font-medium text-[#C8BBA8]">
                      <span>Direct DM</span>
                      <span>Quick reply</span>
                      <span>No forms</span>
                    </div>

                    <div className="btn-sheen mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#F5C156] px-6 py-3.5 text-sm font-semibold text-[#14100C] transition-colors duration-200 group-hover:bg-[#C96524] group-hover:text-[#FFF7EB]">
                      <span>Send a Message on Telegram</span>
                      <SocialIcon id="telegram" />
                    </div>
                  </div>
                </a>

                <a
                  href={BRAND.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="choice-card hover-sheen group flex flex-col justify-between rounded-[1.5rem] p-6 text-left sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-[#5CC0D4]/45 bg-[#17323D] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#BCE4ED]">
                        Strategy Call
                      </span>
                      <span className="font-mono text-xs text-[#C8BBA8]/75">
                        02
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#F3ECE0]">
                      Book a Discovery Call
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C8BBA8]">
                      A focused 1:1 session to review positioning, GTM priorities,
                      and community growth systems.
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="grid grid-cols-3 divide-x divide-[#F3ECE0]/12 border-y border-[#F3ECE0]/12 py-3 text-center text-[11px] font-medium text-[#C8BBA8]">
                      <span>Positioning</span>
                      <span>GTM Audit</span>
                      <span>Next Steps</span>
                    </div>

                    <div className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5CC0D4]/45 bg-[#17323D] px-6 py-3.5 text-sm font-semibold text-[#BCE4ED] transition-colors duration-200 group-hover:border-[#F5C156] group-hover:bg-[#F5C156] group-hover:text-[#14100C]">
                      <Calendar className="h-4 w-4" />
                      <span>Schedule via Calendly</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </a>
              </div>

              {/* Direct email & social links */}
              <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#F3ECE0]/12 pt-8 sm:flex-row">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#F5C156]/25 bg-[#1D1610] px-5 py-2.5 text-sm font-medium text-[#F3ECE0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5C156] hover:text-[#F5C156]"
                >
                  <Mail className="h-4 w-4 text-[#F5C156]" />
                  <span>{BRAND.email}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C8BBA8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5C156]" />
                </a>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5C156]/25 bg-[#1D1610] text-[#F3ECE0]/90 shadow-warm transition-all duration-200 hover:-translate-y-0.5 ${item.hoverColorClass}`}
                    >
                      <SocialIcon id={item.id} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
