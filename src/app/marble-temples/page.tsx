import React from "react";
import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CollectionTierGrid } from "@/components/sections/CollectionTierGrid";
import { WorkshopShowcase } from "@/components/sections/WorkshopShowcase";
import { FiveStepProcessSheet } from "@/components/sections/FiveStepProcessSheet";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { TEMPLE_WIDTH_TIERS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Luxury Marble Temples for Home",
  description:
    "Custom-proportioned marble home temples with 3D concept design visualization from Moonlight Star Marble Hub.",
  alternates: { canonical: "/marble-temples" },
};

export default function MarbleTemplesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Marble Temples", path: "/marble-temples" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow="Custom Home Mandirs"
        heading="Luxury Marble Temples Built to Your Space"
        subheading="Proportion-driven home temples sculpted around your alcove dimensions, lighting plan, and daily rituals."
        primaryCtaLabel="Request Custom 3D Quote"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="How It Works"
        secondaryCtaHref="/how-it-works"
      />
      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>
      <CollectionTierGrid
        id="configurations"
        heading="Explore Home Temple Scales"
        subheading="Select a proportion series to inspect architectural focus areas or request a custom quotation."
        items={TEMPLE_WIDTH_TIERS}
      />
      <WorkshopShowcase />
      <FiveStepProcessSheet />
      <ComparisonTable />
      <ConsultationForm initialConfiguration="Custom Marble Home Temple" />
    </>
  );
}
