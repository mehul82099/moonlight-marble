import React from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";

interface HeroBannerProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  image?: string;
  imageAlt?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  compact?: boolean;
}

export function HeroBanner({
  eyebrow = "Moonlight Star Marble Hub · @moonlightstarmarblehub",
  heading,
  subheading,
  image = asset("/media/photos/hero-1920.webp"),
  imageAlt = "Carved white marble temple with gold leaf detailing",
  primaryCtaLabel = "Request Custom 3D Design",
  primaryCtaHref = "/#enquire",
  secondaryCtaLabel = "Explore Configurations",
  secondaryCtaHref = "/marble-temples",
  compact = false,
}: HeroBannerProps) {
  return (
    <section
      className={`relative flex w-full items-center justify-center overflow-hidden bg-[#14110e] text-white ${
        compact ? "min-h-[62vh] pt-24 pb-16" : "min-h-[92vh] md:min-h-screen pt-24 pb-16"
      }`}
    >
      <img
        src={image}
        alt={imageAlt}
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/75"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <p className="mb-4 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#f2d675]">
          {eyebrow}
        </p>
        <h1 className="mm-heading-balance text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-[0.12em] leading-[1.35] text-white">
          {heading}
        </h1>
        {subheading && (
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#ece6da]">
            {subheading}
          </p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link href={primaryCtaHref} className="mm-btn-gold w-full sm:w-auto">
            {primaryCtaLabel}
          </Link>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Link
              href={secondaryCtaHref}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-md border border-white/75 bg-black/30 px-6 text-sm font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-white hover:text-[#1a1714]"
            >
              {secondaryCtaLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
