import React from "react";
import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PLANNING_GUIDES } from "@/data/content";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Planning Guides & Frequently Asked Questions",
  description:
    "Answers on custom 3D marble temple sizing, room measurement checklists, domestic/international dispatch inquiries, and designer collaborations.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Planning Guides & FAQs", path: "/faq" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow="Planning & Consultation Guide"
        heading="Frequently Asked Questions"
        subheading="Everything homeowners and interior designers commonly ask before starting a custom 3D marble temple commission."
        image={asset(asset("/media/photos/DX10cmlSZUY-800.webp"))}
        imageAlt="Custom marble temple planning and dimension drawing"
        primaryCtaLabel="Ask via Consultation Form"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="How It Works"
        secondaryCtaHref="/how-it-works"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="bg-[#fffbf0] py-14 px-5 lg:px-12">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="mb-6 text-center text-2xl md:text-[2rem] font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
            Questions by Topic
          </h2>
          <FaqAccordion />
        </div>
      </section>

      <section className="bg-white py-14 px-5 lg:px-12">
        <div className="mx-auto max-w-[1140px]">
          <h2 className="text-center text-2xl md:text-[2rem] font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
            Sanctuary Planning Notes
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PLANNING_GUIDES.map((guide) => (
              <article
                key={guide.slug}
                id={guide.slug}
                className="flex flex-col rounded-xl border border-[#e8dcc2] bg-[#fffbf0] p-6"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6505]">
                  Planning Guide
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#1a1714]">
                  {guide.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4a443c]">
                  {guide.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ComparisonTable />
      <ConsultationForm />
    </>
  );
}
