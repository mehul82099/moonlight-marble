"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FOUR_CRAFTING_STAGES } from "@/data/content";

/**
 * Interactive 4-stage craft workflow with split media visual, numbered toggles,
 * progress indicator bar, `1 / 4` counter, and prev/next step controls.
 */
export function ProductionStageSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FOUR_CRAFTING_STAGES[activeIndex];
  const progressPct = ((activeIndex + 1) / FOUR_CRAFTING_STAGES.length) * 100;

  return (
    <section
      id="crafting-stages"
      aria-labelledby="crafting-stages-title"
      className="border-t border-[#e8dcc2] bg-white py-16 md:py-20 text-[#1a1714]"
    >
      <div className="mx-auto max-w-[1200px] px-5">
        <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6505]">
              Bespoke Crafting Process
            </p>
            <h2
              id="crafting-stages-title"
              className="mm-heading-balance mt-2 text-2xl md:text-[2.05rem] font-semibold uppercase tracking-[0.06em] text-[#1a1714]"
            >
              How Your Custom Temple Takes Shape
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#4a443c]">
            From verified room dimensions and 3D modeling through detailed carving and modular packing, every stage aligns to your approved layout.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Active Stage Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#e8dcc2] bg-[#faf6ed]">
              <img
                src={current.image}
                alt={current.alt}
                width={1200}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Interactive 4-Stage List */}
          <div className="lg:col-span-6">
            <ol
              aria-label="Four crafting stages"
              className="divide-y divide-[#e8dcc2] border-y border-[#e8dcc2]"
            >
              {FOUR_CRAFTING_STAGES.map((stage, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={stage.step} className="py-3.5">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={active}
                        onClick={() => setActiveIndex(idx)}
                        className="flex w-full items-center gap-3.5 text-left cursor-pointer py-1"
                      >
                        <span
                          aria-hidden="true"
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm font-semibold tabular-nums transition-colors ${
                            active
                              ? "border-[#8f6505] bg-[#8f6505] text-white"
                              : "border-[#b8860b] bg-white text-[#1a1714]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span
                          className={`text-base sm:text-lg font-semibold transition-colors ${
                            active ? "text-[#1a1714]" : "text-[#5e564c] hover:text-[#1a1714]"
                          }`}
                        >
                          {stage.title}
                        </span>
                      </button>
                    </h3>
                    {active && (
                      <div className="mt-2.5 pl-11 space-y-1.5">
                        <p className="text-sm sm:text-base leading-relaxed text-[#4a443c]">
                          {stage.body}
                        </p>
                        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#8f6505]">
                          {stage.takeaway}
                        </p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>

            {/* Progress Bar & Prev/Next Controls */}
            <div className="mt-5 flex items-center gap-4">
              <div
                aria-hidden="true"
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#efe8da]"
              >
                <div
                  className="h-full rounded-full bg-[#8f6505] transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-sm font-medium text-[#4a443c] tabular-nums">
                {activeIndex + 1} / {FOUR_CRAFTING_STAGES.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous crafting stage"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#d6cbb2] text-[#1a1714] transition-colors hover:border-[#8f6505] hover:text-[#8f6505] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next crafting stage"
                  disabled={activeIndex === FOUR_CRAFTING_STAGES.length - 1}
                  onClick={() =>
                    setActiveIndex((i) =>
                      Math.min(FOUR_CRAFTING_STAGES.length - 1, i + 1),
                    )
                  }
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#d6cbb2] text-[#1a1714] transition-colors hover:border-[#8f6505] hover:text-[#8f6505] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-md border border-[#e8dcc2] bg-[#fffbf0] px-6 py-5 sm:flex-row">
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-[0.04em] text-[#1a1714]">
              Start Your Marble Temple Consultation
            </h3>
            <p className="mt-1 text-sm text-[#4a443c]">
              Share your dimensions and inspiration—no obligation, personalized 3D design guidance.
            </p>
          </div>
          <Link href="/#enquire" className="mm-btn-gold shrink-0">
            Get Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
