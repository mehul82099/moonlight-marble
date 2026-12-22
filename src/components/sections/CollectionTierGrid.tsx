"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, X } from "lucide-react";
import type { SanctuaryConfiguration } from "@/data/catalog";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

interface CollectionTierGridProps {
  id?: string;
  heading: string;
  subheading: string;
  items: SanctuaryConfiguration[];
  ctaLabel?: string;
  onSelectForEnquiry?: (title: string) => void;
}

/**
 * Matches reference `.xhr0vW_section2` 4-column desktop / horizontal mobile snap grid
 * with top-left gold architectural pill, bottom dark gradient title, and slide-over specification drawer.
 */
export function CollectionTierGrid({
  id,
  heading,
  subheading,
  items,
  ctaLabel = "Understand Design & Sizing",
  onSelectForEnquiry,
}: CollectionTierGridProps) {
  const [selected, setSelected] = useState<SanctuaryConfiguration | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentUrl =
    typeof window !== "undefined" ? window.location.href : undefined;
  const whatsappUrl = selected
    ? buildProductWhatsAppUrl({
        productTitle: selected.title,
        pageUrl: currentUrl,
      })
    : null;

  return (
    <section
      id={id}
      className="border-t border-[#e0e0e0] bg-white py-14 md:py-16 px-4 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2 className="mm-heading-balance text-2xl md:text-[2rem] font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
            {heading}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[#4a443c]">
            {subheading}
          </p>
        </div>

        {/* 4-column desktop, horizontal snap carousel on mobile/tablet */}
        <div className="mm-snap-scroll flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative flex-shrink-0 w-[78vw] sm:w-[300px] lg:w-full h-[320px] sm:h-[380px] lg:h-[440px] snap-start overflow-hidden rounded-md border border-[#e8dcc2] bg-[#1a1714] text-left cursor-pointer transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(0,0,0,0.16)]"
            >
              <img
                src={item.image}
                alt={item.alt}
                width={800}
                height={1000}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
              />
              <span className="absolute top-4 left-4 inline-block rounded bg-[#8f6505] px-3.5 py-2 text-xs font-medium uppercase tracking-[0.06em] text-white shadow">
                {item.scaleLabel}
              </span>
              <div className="absolute inset-x-4 bottom-4 z-10 text-white">
                <p className="text-base sm:text-lg font-medium tracking-[0.04em]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-[#e8dcc2]">
                  {item.proportionNote}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={() => setSelected(items[0] || null)}
            className="mm-btn-gold"
          >
            {ctaLabel}
          </button>
        </div>
      </div>

      {/* Specification & Process Detail Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-[160] flex justify-end bg-black/65"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-config-title"
            className="flex h-full w-full max-w-2xl flex-col bg-white text-[#1a1714] shadow-2xl overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e8dcc2] bg-[#fffbf0] px-6 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8f6505]">
                  {selected.categoryLabel}
                </p>
                <h3
                  id="drawer-config-title"
                  className="text-lg font-semibold text-[#1a1714]"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close configuration details"
                onClick={() => setSelected(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded bg-[#181818] text-white hover:bg-[#8f6505]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="overflow-hidden rounded-lg border border-[#e8dcc2] bg-[#1a1714]">
                <img
                  src={selected.image}
                  alt={selected.alt}
                  width={800}
                  height={1000}
                  className="max-h-[340px] w-full object-cover"
                />
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#8f6505]">
                  {selected.scaleLabel}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#4a443c]">
                  {selected.summary}
                </p>
              </div>

              <div className="rounded-lg border border-[#e8dcc2] bg-[#fffbf0] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
                  What We Tailor With You
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.designFocus.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#4a443c]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                {!selected.specsConfirmed && (
                  <p className="mt-4 border-t border-[#e8dcc2] pt-3 text-xs leading-relaxed text-[#5e564c]">
                    Exact marble options, finalized dimensions, and itemized pricing are confirmed directly in your personalized 3D consultation quote.
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
                {onSelectForEnquiry ? (
                  <button
                    type="button"
                    onClick={() => {
                      const title = selected.title;
                      setSelected(null);
                      onSelectForEnquiry(title);
                    }}
                    className="mm-btn-gold flex-1"
                  >
                    Request Quote for This Style
                  </button>
                ) : (
                  <Link
                    href={`/?config=${encodeURIComponent(selected.title)}#enquire`}
                    onClick={() => setSelected(null)}
                    className="mm-btn-gold flex-1"
                  >
                    Request Quote for This Style
                  </Link>
                )}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mm-btn-outline-gold flex-1"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
