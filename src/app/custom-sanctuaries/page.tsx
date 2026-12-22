import React from "react";
import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CollectionTierGrid } from "@/components/sections/CollectionTierGrid";
import { ProductionStageSwitcher } from "@/components/sections/ProductionStageSwitcher";
import { BeforeAfterCompare } from "@/components/sections/BeforeAfterCompare";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ALL_CONFIGURATIONS } from "@/data/catalog";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Custom 3D Architectural Sanctuaries",
  description:
    "Explore bespoke architectural marble sanctuaries drafted from custom 3D elevations by Moonlight Star Marble Hub.",
  alternates: { canonical: "/custom-sanctuaries" },
};

export default function CustomSanctuariesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Custom Sanctuaries", path: "/custom-sanctuaries" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow="Architectural Commissions"
        heading="Custom 3D Marble Sanctuaries"
        subheading="Commission a bespoke spiritual focal point planned in 3D from floor plinth to shikhar or arch crown."
        image={asset(asset("/media/photos/DQy9aVnEkR8-800.webp"))}
        imageAlt="Custom 3D architectural marble sanctuary elevation drawing"
        primaryCtaLabel="Start Custom Commission"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="How It Works"
        secondaryCtaHref="/how-it-works"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>

      <CollectionTierGrid
        heading="Bespoke Spatial Families"
        subheading="Every architectural commission starts from your verified site dimensions rather than rigid off-the-shelf sizing."
        items={ALL_CONFIGURATIONS}
      />

      <BeforeAfterCompare />
      <ProductionStageSwitcher />
      <ConsultationForm initialConfiguration="Custom 3D Architectural Sanctuary" />
    </>
  );
}
