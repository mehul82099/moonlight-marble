"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

const GALLERY_ITEMS = [
  {
    src: "/media/craft-atelier.svg",
    alt: "Custom 3D marble temple elevation drafting and joinery overview",
    title: "3D Sanctuary Elevation & Joinery",
    caption: "Every pillar, arch, and inlay border is mapped around your room height before carving.",
  },
  {
    src: "/media/tier-classic.svg",
    alt: "Architectural elevation of a fluted-pillar white marble mandir pavilion",
    title: "Fluted Pillar & Toran Geometry",
    caption: "Balanced column spacing designed around multi-deity seating and daily worship.",
  },
  {
    src: "/media/international-crate.svg",
    alt: "Protective modular marble packaging illustration for domestic and international transit",
    title: "Protective Modular Crating",
    caption: "Numbered sections organized for careful transit and coordinated destination setup.",
  },
];

const CAPABILITY_PILLARS = [
  {
    title: "Custom-3D Design",
    subtitle: "Preview proportions and layout before stone cutting starts",
  },
  {
    title: "Tailored Sizing",
    subtitle: "Drafted to fit apartment alcoves, niches, and dedicated rooms",
  },
  {
    title: "Visual Milestones",
    subtitle: "Progress updates shared prior to packing and dispatch",
  },
  {
    title: "Global Inquiries",
    subtitle: "Domestic and international consultation & crating support",
  },
];

/**
 * Architectural studio showcase section:
 * Lead 4:3 zoomable visual, 4 left-bordered pillar items (no fabricated stats),
 * 2-tile architectural grid, keyboard-accessible lightbox modal, and ivory consultation CTA box.
 */
export function WorkshopShowcase() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  const activeItem = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section
      id="studio-craft"
      aria-labelledby="studio-craft-heading"
      className="bg-white py-16 md:py-20 text-[#1a1714]"
    >
      <div className="mx-auto max-w-[1200px] px-5">
        <header className="mx-auto mb-8 max-w-[740px] text-center">
          <h2
            id="studio-craft-heading"
            className="mm-heading-balance text-2xl md:text-[2.1rem] font-semibold uppercase tracking-[0.06em] text-[#1a1714]"
          >
            Architectural Craft Meets Custom 3D Planning
          </h2>
          <p className="mx-auto mt-3.5 max-w-[56ch] text-[1.05rem] leading-[1.65] text-[#4a443c]">
            Explore how Moonlight Star Marble Hub bridges traditional temple proportions with modern 3D visualization—before a single block is carved.
          </p>
        </header>

        {/* Lead 4:3 Zoomable Showcase */}
        <figure className="relative">
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-md bg-[#efe8da] text-left cursor-zoom-in"
          >
            <img
              src={GALLERY_ITEMS[0].src}
              alt={GALLERY_ITEMS[0].alt}
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-[#1a1714]/70 text-white"
            >
              <Maximize2 className="h-4 w-4" />
            </span>
            <span className="sr-only">Enlarge architectural craft preview</span>
          </button>
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-md bg-gradient-to-b from-transparent via-[#14110e]/55 to-[#14110e]/90 px-4 pt-12 pb-3.5 text-sm text-white">
            <strong className="block font-semibold">{GALLERY_ITEMS[0].title}</strong>
            <span className="mt-0.5 hidden sm:block text-white/90">
              {GALLERY_ITEMS[0].caption}
            </span>
          </figcaption>
        </figure>

        {/* 4 Left-Bordered Capability Pillars (Verified Framing — Zero Fake Stats) */}
        <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_PILLARS.map((pillar) => (
            <li
              key={pillar.title}
              className="border-l-2 border-[#b8860b] pl-3.5"
            >
              <strong className="block text-lg font-semibold text-[#1a1714]">
                {pillar.title}
              </strong>
              <span className="mt-1 block text-sm leading-snug text-[#4a443c]">
                {pillar.subtitle}
              </span>
            </li>
          ))}
        </ul>

        {/* 2-Tile Grid + Ivory Consultation Card */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {GALLERY_ITEMS.slice(1).map((tile, idx) => (
            <figure key={tile.title} className="relative">
              <button
                type="button"
                onClick={() => setLightboxIdx(idx + 1)}
                className="group relative block aspect-[4/3] sm:aspect-[4/4] w-full overflow-hidden rounded-md bg-[#efe8da] text-left cursor-zoom-in"
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-[#1a1714]/70 text-white"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
                <span className="sr-only">Enlarge {tile.title}</span>
              </button>
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-md bg-gradient-to-b from-transparent via-[#14110e]/55 to-[#14110e]/90 px-4 pt-10 pb-3 text-sm text-white">
                <strong className="block font-semibold">{tile.title}</strong>
                <span className="mt-0.5 block text-xs text-white/90">
                  {tile.caption}
                </span>
              </figcaption>
            </figure>
          ))}

          {/* Ivory CTA Block spanning full row */}
          <div className="sm:col-span-2 flex flex-col justify-between gap-5 rounded-md border border-[#e8dcc2] bg-[#fffbf0] px-6 py-7 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-semibold uppercase tracking-[0.05em] text-[#1a1714]">
                Tell Us About Your Prayer Space
              </h3>
              <p className="mt-1.5 max-w-xl text-base text-[#4a443c]">
                Share your wall dimensions and room photos to begin a bespoke marble temple consultation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-stretch gap-2 shrink-0 md:w-[280px]">
              <Link href="/#enquire" className="mm-btn-gold w-full">
                Request Free Consultation
              </Link>
              <Link
                href="/how-it-works"
                className="py-1.5 text-center text-sm font-medium text-[#1a1714] underline decoration-[#b8860b] underline-offset-4 hover:text-[#8f6505]"
              >
                Explore the 5-step process
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged architectural studio preview"
          className="fixed inset-0 z-[180] grid grid-rows-[auto_minmax(0,1fr)_auto] bg-[#14110e] text-[#f3ecdf]"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex items-center justify-between px-5 py-3"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm tracking-[0.08em] text-[#bdb4a6] tabular-nums">
              {lightboxIdx + 1} / {GALLERY_ITEMS.length}
            </span>
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIdx(null)}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#fffbf0]/40 text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex min-h-0 items-center justify-center px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-full max-w-full rounded object-contain"
            />
          </div>

          <div
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Previous visual"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                )
              }
              className="grid h-11 w-11 place-items-center rounded-full border border-[#fffbf0]/40 text-white hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <p className="text-center text-sm text-[#bdb4a6]">
              <strong className="block text-base font-semibold text-white">
                {activeItem.title}
              </strong>
              <span>{activeItem.caption}</span>
            </p>
            <button
              type="button"
              aria-label="Next visual"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
              }
              className="grid h-11 w-11 place-items-center rounded-full border border-[#fffbf0]/40 text-white hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
