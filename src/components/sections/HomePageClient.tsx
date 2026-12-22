"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, Instagram } from "lucide-react";
import { brandConfig } from "@/data/brand";
import { POOJA_ROOM_TIERS, TEMPLE_WIDTH_TIERS } from "@/data/catalog";
import { PLANNING_GUIDES } from "@/data/content";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { FiveStepProcessSheet } from "@/components/sections/FiveStepProcessSheet";
import { CollectionTierGrid } from "@/components/sections/CollectionTierGrid";
import { WorkshopShowcase } from "@/components/sections/WorkshopShowcase";
import { ProductionStageSwitcher } from "@/components/sections/ProductionStageSwitcher";
import { ProjectPortfolioGrid } from "@/components/sections/ProjectPortfolioGrid";
import { BeforeAfterCompare } from "@/components/sections/BeforeAfterCompare";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { PhotoGallery } from "@/components/sections/PhotoGallery";
import type { GalleryResult } from "@/lib/views";
import { asset } from "@/lib/asset";

function subscribeQuery(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getConfigFromUrl() {
  return new URLSearchParams(window.location.search).get("config") ?? "";
}

function getServerConfig() {
  return "";
}

export function HomePageClient({ gallery }: { gallery: GalleryResult }) {
  const [clickedConfig, setClickedConfig] = useState("");
  const urlConfig = useSyncExternalStore(
    subscribeQuery,
    getConfigFromUrl,
    getServerConfig,
  );
  const selectedConfig = clickedConfig || urlConfig;

  const handleEnquireStyle = (title: string) => {
    setClickedConfig(title);
    const el = document.getElementById("enquire");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* 1. Full-Bleed Architectural Hero */}
      <HeroBanner
        eyebrow={`${brandConfig.name} · ${brandConfig.handle}`}
        heading="Luxury Marble Temples Crafted Around Your Home"
        subheading="Custom 3D marble temple and pooja room design consultations tailored to your room proportions, deity layout, and aesthetic vision."
        primaryCtaLabel="Request Custom 3D Design"
        primaryCtaHref="/#enquire"
        secondaryCtaLabel="Explore Configurations"
        secondaryCtaHref="/marble-temples"
      />

      {/* 2. 5-Step Process Ledger */}
      <FiveStepProcessSheet />

      {/* 3. Pooja Room Configuration Tiers */}
      <CollectionTierGrid
        id="pooja-room-tiers"
        heading="Sanctuary Configurations for Every Space"
        subheading="Explore architectural starting points proportioned for apartment alcoves, family living spaces, and full dedicated pooja rooms."
        items={POOJA_ROOM_TIERS}
        ctaLabel="Understand Design & Sizing"
        onSelectForEnquiry={handleEnquireStyle}
      />

      {/* 4. Studio & 3D Architectural Craft Showcase */}
      <WorkshopShowcase />

      {/* 5. 4-Stage Bespoke Crafting Switcher */}
      <ProductionStageSwitcher />

      {/* 6. Width & Proportion Tiers */}
      <CollectionTierGrid
        id="temple-proportions"
        heading="Marble Temples Proportioned to Your Wall"
        subheading="Every mandir elevation is customized around your wall width, ceiling height, and deity seating needs."
        items={TEMPLE_WIDTH_TIERS}
        ctaLabel="Review Proportion Guide"
        onSelectForEnquiry={handleEnquireStyle}
      />

      {/* 7. Custom 3D Concept Feature Band (matches reference .crV0ba_section_video) */}
      <section
        aria-labelledby="custom-3d-heading"
        className="bg-[#fffbf0] py-16 px-5 lg:px-16"
      >
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6505]">
              3D Spatial Preview
            </p>
            <h2
              id="custom-3d-heading"
              className="text-2xl md:text-3xl font-semibold uppercase tracking-[0.08em] text-[#1a1714]"
            >
              Visualize Your Temple in 3D Before Carving Begins
            </h2>
            <p className="text-base leading-relaxed text-[#4a443c]">
              Rather than guessing from catalog photos, start with a spatial consultation where wall clearances, idol pedestals, and arch proportions are planned in 3D around your room.
            </p>
            <ul className="space-y-2.5 text-left text-sm sm:text-base text-[#3a352e]">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]" aria-hidden="true" />
                <span>Review custom arch, pillar, and storage proportions together</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]" aria-hidden="true" />
                <span>Align lighting outlets and base dimensions before site finishing</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]" aria-hidden="true" />
                <span>Suitable for homeowners and interior design studios alike</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/how-it-works" className="mm-btn-dark">
                See How 3D Design Works
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-[#e8dcc2] bg-white shadow-md">
              <img
                src={asset(asset("/media/photos/DX10cmlSZUY-800.webp"))}
                alt="Pillared marble temple room with carved arches"
                width={1200}
                height={800}
                loading="lazy"
                className="h-[280px] sm:h-[420px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Dark Architectural Commitment Banner (zero unverified counters) */}
      <section
        aria-label="Design and dispatch principles"
        className="relative overflow-hidden bg-[#14110e] py-16 px-5 text-white"
      >
        <img
          src={asset(asset("/media/photos/hero-1920.webp"))}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1080}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative z-10 mx-auto max-w-[1140px] text-center">
          <h2 className="text-xl sm:text-2xl font-medium uppercase tracking-[0.16em] text-white">
            Bespoke Marble Craftsmanship, Guided Step by Step
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-semibold tracking-[0.06em] text-[#f2d675]">
                3D Planned
              </p>
              <p className="mt-1.5 text-sm uppercase tracking-[0.14em] text-[#e6e1d6]">
                Proportion Review First
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold tracking-[0.06em] text-[#f2d675]">
                Made to Fit
              </p>
              <p className="mt-1.5 text-sm uppercase tracking-[0.14em] text-[#e6e1d6]">
                Tailored to Room Dimensions
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold tracking-[0.06em] text-[#f2d675]">
                Global Enquiries
              </p>
              <p className="mt-1.5 text-sm uppercase tracking-[0.14em] text-[#e6e1d6]">
                Domestic &amp; International Crating
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Filterable Sanctuary Styles Grid */}
      <ProjectPortfolioGrid onEnquireStyle={handleEnquireStyle} />

      {/* 9b. Real project photography, ordered by Instagram view count */}
      <PhotoGallery gallery={gallery} />

      {/* 10. Conditional Approved Testimonials (omitted while 0 verified testimonials exist) */}
      <TestimonialSection omitWhenEmpty />

      {/* 11. Interactive Before & After Slider */}
      <BeforeAfterCompare />

      {/* 12. Verified Instagram Connect Band */}
      <section
        aria-labelledby="instagram-connect-heading"
        className="border-y border-[#e8dcc2] bg-white py-12 px-5"
      >
        <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-6 rounded-xl border border-[#e8dcc2] bg-[#fffbf0] px-6 py-8 text-center md:flex-row md:text-left">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6505]">
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Verified Social Profile</span>
            </p>
            <h2
              id="instagram-connect-heading"
              className="text-xl sm:text-2xl font-semibold text-[#1a1714]"
            >
              Follow &amp; Message {brandConfig.name} on Instagram
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-[#4a443c]">
              Explore updates and reach our studio directly via Instagram DM at{" "}
              <span translate="no" className="font-semibold text-[#1a1714]">
                {brandConfig.handle}
              </span>
              .
            </p>
          </div>
          <a
            href={brandConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mm-btn-gold shrink-0"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>Open {brandConfig.handle}</span>
          </a>
        </div>
      </section>

      {/* 13. Planning Guides Strip (matches reference _9rSZSa_happyclient ivory cards) */}
      <section
        aria-labelledby="planning-guides-heading"
        className="bg-[#fffbf0] py-16 px-4 lg:px-12"
      >
        <div className="mx-auto max-w-[1280px]">
          <h2
            id="planning-guides-heading"
            className="text-center text-2xl font-semibold uppercase tracking-[0.12em] text-[#1a1714]"
          >
            Temple Planning Guides
          </h2>

          <div className="mm-snap-scroll mt-8 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible">
            {PLANNING_GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="flex-shrink-0 w-[82vw] sm:w-[320px] md:w-full snap-start overflow-hidden rounded-lg border border-[#e8dcc2] bg-white shadow-sm flex flex-col"
              >
                <div className="relative h-[220px] w-full overflow-hidden bg-[#1a1714]">
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center p-5 text-center">
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8f6505]">
                    {guide.readTime}
                  </span>
                  <h3 className="mt-2 line-clamp-2 text-lg font-medium text-[#1a1714]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4a443c]">
                    {guide.excerpt}
                  </p>
                  <Link
                    href={guide.href}
                    className="mt-4 inline-block text-sm font-semibold text-[#8f6505] underline underline-offset-4 hover:text-[#1a1714]"
                  >
                    Read Guide
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/faq" className="mm-btn-dark">
              View All Planning FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* 14. Multi-Step Split Consultation & Enquiry Form */}
      <ConsultationForm initialConfiguration={selectedConfig} />
    </>
  );
}
