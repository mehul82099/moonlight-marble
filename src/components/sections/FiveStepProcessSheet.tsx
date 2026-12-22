"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";
import { FIVE_STEP_PROCESS } from "@/data/content";
import { brandConfig } from "@/data/brand";

/**
 * Structured five-step consultation ledger:
 * Warm ivory `#fffbf0` backdrop, bordered white ledger sheet (`#e8dcc2`),
 * numbered circular step markers (step 1 solid gold), desktop column overview,
 * and mobile expandable accordion steps.
 */
export function FiveStepProcessSheet() {
  const [openStep, setOpenStep] = useState<number>(1);

  return (
    <section
      id="five-steps"
      aria-labelledby="five-steps-heading"
      className="bg-[#fffbf0] py-16 md:py-20 text-[#1a1714]"
    >
      <div className="mx-auto max-w-[1200px] px-5">
        <header className="mx-auto mb-8 max-w-[760px] text-center">
          <h2
            id="five-steps-heading"
            className="mm-heading-balance text-2xl md:text-[2.1rem] font-semibold uppercase tracking-[0.08em] text-[#1a1714]"
          >
            From First Consultation to Sacred Sanctuary, in Five Steps
          </h2>
          <p className="mx-auto mt-3.5 max-w-[56ch] text-[1.05rem] leading-[1.65] text-[#4a443c]">
            A transparent custom-3D design and marble crafting flow—so you review dimensions, layout, and progress clearly at every stage.
          </p>
        </header>

        <div className="rounded-md border border-[#e8dcc2] bg-white px-4 pt-2 pb-4 md:px-7 md:pt-4 md:pb-6">
          {/* Desktop Column Header */}
          <div
            aria-hidden="true"
            className="hidden lg:grid lg:grid-cols-[48px_minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)_168px] lg:gap-6 lg:border-b lg:border-[#e8dcc2] lg:py-3 lg:text-xs lg:font-semibold lg:uppercase lg:tracking-[0.12em] lg:text-[#7a5a08]"
          >
            <span>#</span>
            <span>The Step</span>
            <span>What You Share</span>
            <span>Our Studio Flow</span>
            <span>Milestone</span>
          </div>

          <ol className="divide-y divide-[#e8dcc2]">
            {FIVE_STEP_PROCESS.map((item) => {
              const isOpen = openStep === item.step;
              const panelId = `five-steps-panel-${item.step}`;
              return (
                <li
                  key={item.step}
                  className="py-4 lg:grid lg:grid-cols-[48px_minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)_168px] lg:items-start lg:gap-6 lg:py-5"
                >
                  {/* Step Circle + Mobile Accordion Trigger */}
                  <div className="flex items-start gap-3.5 lg:contents">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-[#b8860b] text-base font-medium tabular-nums ${
                        item.step === 1 || isOpen
                          ? "bg-[#8f6505] text-white border-[#8f6505]"
                          : "bg-white text-[#1a1714]"
                      }`}
                    >
                      {item.step}
                    </span>

                    <div className="min-w-0 flex-1 lg:contents">
                      <h3 className="lg:pr-2">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() =>
                            setOpenStep((prev) =>
                              prev === item.step ? 0 : item.step,
                            )
                          }
                          className="flex w-full min-h-[40px] items-center justify-between gap-2 text-left text-base font-semibold tracking-[0.02em] text-[#1a1714] lg:pointer-events-none lg:min-h-0"
                        >
                          <span>{item.title}</span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#8f6505] transition-transform duration-200 lg:hidden ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <p className="mt-1 hidden text-sm leading-relaxed text-[#4a443c] lg:block">
                          {item.summary}
                        </p>
                      </h3>

                      {/* Desktop columns 3, 4, 5 */}
                      <div className="hidden text-sm leading-relaxed text-[#4a443c] lg:block">
                        {item.whatYouDo}
                      </div>
                      <div className="hidden text-sm leading-relaxed text-[#4a443c] lg:block">
                        {item.whatWeDo}
                      </div>
                      <div className="hidden lg:block">
                        <span className="inline-flex items-center rounded-full border border-[#e8dcc2] bg-[#fffbf0] px-3 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#7a5a08]">
                          {item.stageTag}
                        </span>
                      </div>

                      {/* Mobile Expandable Body */}
                      <div
                        id={panelId}
                        className={`mt-3 space-y-2.5 lg:hidden ${isOpen ? "block" : "hidden"}`}
                      >
                        <span className="inline-flex items-center rounded-full border border-[#e8dcc2] bg-[#fffbf0] px-3 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#7a5a08]">
                          {item.stageTag}
                        </span>
                        <p className="text-sm leading-relaxed text-[#4a443c]">
                          {item.summary}
                        </p>
                        <div className="grid grid-cols-1 gap-2 rounded bg-[#fffbf0] p-3 text-sm sm:grid-cols-2">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7a5a08]">
                              What You Share
                            </p>
                            <p className="mt-0.5 text-[#4a443c]">{item.whatYouDo}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7a5a08]">
                              Our Studio Flow
                            </p>
                            <p className="mt-0.5 text-[#4a443c]">{item.whatWeDo}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-4 border-t border-[#e8dcc2] pt-4 text-center text-base font-medium text-[#1a1714]">
            Your bespoke marble sanctuary, proportioned and crafted for peaceful daily prayer.
          </p>
        </div>

        {/* Bottom Consultation CTA Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-md border border-[#e8dcc2] bg-white px-6 py-5 sm:flex-row">
          <p className="text-center text-sm sm:text-left sm:text-base text-[#4a443c]">
            <strong className="font-semibold text-[#1a1714]">
              Step 1 starts with your room dimensions.
            </strong>{" "}
            Share your alcove size and inspiration to request a custom 3D consultation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link href="/#enquire" className="mm-btn-gold">
              Request Free Consultation
            </Link>
            {brandConfig.contact.phoneConfirmed && brandConfig.contact.phone && (
              <a
                href={`tel:${brandConfig.contact.phone}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1a1714] underline decoration-[#b8860b] underline-offset-4 hover:text-[#8f6505]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{brandConfig.contact.phone}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
