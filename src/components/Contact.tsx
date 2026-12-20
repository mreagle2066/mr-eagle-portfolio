"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, RotateCcw } from "lucide-react";
import {
  BRAND,
  BUDGET_RANGES,
  PROJECT_TYPES,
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

interface ContactProps {
  selectedProjectType?: string;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  company: "",
  projectType: PROJECT_TYPES[0],
  budgetRange: BUDGET_RANGES[4],
  message: "",
};

export function Contact({ selectedProjectType }: ContactProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: selectedProjectType }));
      setSubmitted(false);
      setErrorMessage(null);
    }
  }, [selectedProjectType]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.projectType.trim() ||
      !form.budgetRange.trim() ||
      !form.message.trim()
    ) {
      setErrorMessage("Please complete all required fields before sending.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setErrorMessage(
          payload?.error ||
            "Something went wrong while sending your message. Please try again."
        );
        return;
      }

      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch {
      setErrorMessage(
        "Unable to send your message right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#F5C156]/20 bg-gradient-to-br from-[#8F3D0E] via-[#7A330B] to-[#5B2406] py-20 text-[#FFF7EB] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="grid items-start gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
            {/* Left column */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-3.5 py-1.5 shadow-warm">
                <span className="h-2 w-2 rounded-full bg-[#F5C156]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C156]">
                  Contact
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-[#FFF7EB] sm:text-4xl lg:text-[3rem]">
                Have a product worth{" "}
                <span className="italic text-[#F5C156]">believing in</span>?
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#FFF7EB]/88">
                Tell me what you are building, where the story is stuck, and
                what moving forward would look like.
              </p>

              <div className="mt-9 space-y-5 border-t border-[#FFF7EB]/20 pt-8">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="group inline-flex items-center gap-3 rounded-full border border-[#F5C156]/30 bg-[#14100C] px-5 py-2.5 text-sm font-medium text-[#F3ECE0] shadow-warm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5C156] hover:text-[#F5C156]"
                >
                  <Mail className="h-4 w-4 text-[#F5C156]" />
                  <span>{BRAND.email}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C8BBA8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5C156]" />
                </a>

                <div className="flex flex-wrap items-center gap-3">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5C156]/25 bg-[#14100C] text-[#F3ECE0]/90 shadow-warm transition-all duration-200 hover:-translate-y-0.5 ${item.hoverColorClass}`}
                    >
                      <SocialIcon id={item.id} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column: Inquiry form */}
            <div className="overflow-hidden rounded-3xl border border-[#F5C156]/30 bg-[#14100C] shadow-warm-lg">
              <div className="h-1.5 w-full bg-[#3B6D7E]" />
              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-left">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#17323D] text-[#BCE4ED]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-serif text-3xl font-medium text-[#F3ECE0]">
                      Message received.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C8BBA8]">
                      Thank you for reaching out. Your brief has been saved and
                      will be reviewed carefully so we can follow up with the
                      next practical step.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F5C156] px-6 py-3 text-sm font-semibold text-[#14100C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C96524] hover:text-[#FFF7EB]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#C8BBA8]"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          placeholder="Your name"
                          className="mt-2 w-full rounded-xl border border-[#F3ECE0]/14 bg-[#1D1610] px-4 py-3 text-sm text-[#F3ECE0] placeholder:text-[#A39482]/65 focus:border-[#F5C156] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#C8BBA8]"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="you@project.xyz"
                          className="mt-2 w-full rounded-xl border border-[#F3ECE0]/14 bg-[#1D1610] px-4 py-3 text-sm text-[#F3ECE0] placeholder:text-[#A39482]/65 focus:border-[#F5C156] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium uppercase tracking-[0.12em] text-[#C8BBA8]"
                      >
                        Company / project
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm({ ...form, company: e.target.value })
                        }
                        placeholder="Protocol, studio, or team name"
                        className="mt-2 w-full rounded-xl border border-[#F3ECE0]/14 bg-[#1D1610] px-4 py-3 text-sm text-[#F3ECE0] placeholder:text-[#A39482]/65 focus:border-[#F5C156] focus:outline-none"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-project-type"
                          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#C8BBA8]"
                        >
                          What do you need? *
                        </label>
                        <select
                          id="contact-project-type"
                          name="projectType"
                          value={form.projectType}
                          onChange={(e) =>
                            setForm({ ...form, projectType: e.target.value })
                          }
                          className="mt-2 w-full rounded-xl border border-[#F3ECE0]/14 bg-[#1D1610] px-4 py-3 text-sm text-[#F3ECE0] focus:border-[#F5C156] focus:outline-none"
                        >
                          {PROJECT_TYPES.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-budget"
                          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#C8BBA8]"
                        >
                          Budget range *
                        </label>
                        <select
                          id="contact-budget"
                          name="budgetRange"
                          value={form.budgetRange}
                          onChange={(e) =>
                            setForm({ ...form, budgetRange: e.target.value })
                          }
                          className="mt-2 w-full rounded-xl border border-[#F3ECE0]/14 bg-[#1D1610] px-4 py-3 text-sm text-[#F3ECE0] focus:border-[#F5C156] focus:outline-none"
                        >
                          {BUDGET_RANGES.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium uppercase tracking-[0.12em] text-[#C8BBA8]"
                      >
                        Project details *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        placeholder="What are you building, what stage are you at, and what would success look like?"
                        className="mt-2 w-full rounded-xl border border-[#F3ECE0]/14 bg-[#1D1610] px-4 py-3 text-sm text-[#F3ECE0] placeholder:text-[#A39482]/65 focus:border-[#F5C156] focus:outline-none"
                      />
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#C96524]/70 bg-[#8F3D0E]/25 px-4 py-3 text-sm text-[#F5C156]"
                      >
                        {errorMessage}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5C156] px-6 py-3.5 text-sm font-semibold text-[#14100C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C96524] hover:text-[#FFF7EB] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? "Sending brief…" : "Send message"}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
