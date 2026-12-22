"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ALL_CONFIGURATIONS,
  CATALOG_CATEGORIES,
  type CatalogCategoryId,
  type SanctuaryConfiguration,
} from "@/data/catalog";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Matches reference `._9yxmDa_projecsection`:
 * Filterable category tabs, 3-column rounded 12px cards with 250px image area,
 * uppercase title, category subtitle, dual outline/solid actions, and modal quick-view.
 */
export function ProjectPortfolioGrid({
  onEnquireStyle,
}: {
  onEnquireStyle?: (styleTitle: string) => void;
}) {
  const [activeCat, setActiveCat] = useState<"all" | CatalogCategoryId>("all");
  const [inspecting, setInspecting] = useState<SanctuaryConfiguration | null>(null);

  const filtered = useMemo(() => {
    if (activeCat === "all") return ALL_CONFIGURATIONS;
    return ALL_CONFIGURATIONS.filter((c) => c.category === activeCat);
  }, [activeCat]);

  const pageUrl =
    typeof window !== "undefined" ? window.location.href : undefined;
  const waUrl = inspecting
    ? buildProductWhatsAppUrl({ productTitle: inspecting.title, pageUrl })
    : null;

  return (
    <section
      id="explore-configurations"
      aria-labelledby="portfolio-grid-heading"
      className="bg-white py-16 px-4 lg:px-16"
    >
      <div className="mx-auto max-w-[1280px]">
        <h2
          id="portfolio-grid-heading"
          className="mm-heading-balance text-center text-2xl md:text-[2.1rem] font-semibold uppercase tracking-[0.12em] text-[#1a1714]"
        >
          Explore Temple Configurations
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-center text-sm sm:text-base text-[#4a443c]">
          Select a spatial family below to explore architectural directions or request a tailored quote around your wall measurements.
        </p>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter temple configurations by category"
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
        >
          {CATALOG_CATEGORIES.map((cat) => {
            const isActive = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCat(cat.id)}
                className={`min-h-[42px] rounded-md border px-5 text-xs sm:text-sm font-medium uppercase tracking-[0.08em] cursor-pointer transition-[background-color,color,border-color] duration-200 ${
                  isActive
                    ? "border-[#1a1714] bg-[#1a1714] text-white"
                    : "border-[#d8c8a5] bg-white text-[#1a1714] hover:border-[#8f6505] hover:text-[#8f6505]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-xl border border-[#e8dcc2] bg-[#fffbf0] p-8 text-center text-[#4a443c]">
            No configurations match this filter yet.
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)]"
              >
                <button
                  type="button"
                  onClick={() => setInspecting(item)}
                  className="relative h-[250px] w-full overflow-hidden bg-[#1a1714] text-left cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <span className="sr-only">Inspect {item.title}</span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-1 text-base font-semibold uppercase tracking-[0.06em] text-[#1a1714]">
                    {item.title}
                  </h3>
                  <p className="mt-1 mb-4 text-xs font-medium uppercase tracking-[0.08em] text-[#8f6505]">
                    {item.categoryLabel} · {item.scaleLabel}
                  </p>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-[#4a443c]">
                    {item.proportionNote}
                  </p>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setInspecting(item)}
                      className="mm-btn-outline-gold flex-1 !min-h-[38px] !px-3 !text-xs"
                    >
                      View Concept
                    </button>
                    {onEnquireStyle ? (
                      <button
                        type="button"
                        onClick={() => onEnquireStyle(item.title)}
                        className="mm-btn-gold flex-1 !min-h-[38px] !px-3 !text-xs"
                      >
                        Get Quote
                      </button>
                    ) : (
                      <Link
                        href={`/?config=${encodeURIComponent(item.title)}#enquire`}
                        className="mm-btn-gold flex-1 !min-h-[38px] !px-3 !text-xs"
                      >
                        Get Quote
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-9 text-center">
          <Link href="/marble-temples" className="mm-btn-gold">
            Explore Full Collection Overview
          </Link>
        </div>
      </div>

      {/* Quick Preview Modal */}
      {inspecting && (
        <div
          className="fixed inset-0 z-[170] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setInspecting(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
            className="w-full max-w-xl overflow-hidden rounded-xl bg-white text-[#1a1714] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 w-full bg-[#1a1714]">
              <img
                src={inspecting.image}
                alt={inspecting.alt}
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#8f6505]">
                  {inspecting.categoryLabel} · {inspecting.scaleLabel}
                </p>
                <h3 id="quick-view-title" className="mt-1 text-xl font-semibold">
                  {inspecting.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a443c]">
                  {inspecting.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {onEnquireStyle ? (
                  <button
                    type="button"
                    onClick={() => {
                      const title = inspecting.title;
                      setInspecting(null);
                      onEnquireStyle(title);
                    }}
                    className="mm-btn-gold flex-1"
                  >
                    Enquire for Custom Quote
                  </button>
                ) : (
                  <Link
                    href={`/?config=${encodeURIComponent(inspecting.title)}#enquire`}
                    onClick={() => setInspecting(null)}
                    className="mm-btn-gold flex-1"
                  >
                    Enquire for Custom Quote
                  </Link>
                )}
                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mm-btn-outline-gold"
                  >
                    WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setInspecting(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#d6cbb2] px-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#4a443c] hover:bg-[#fffbf0]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
