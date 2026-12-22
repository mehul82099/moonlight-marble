import React from "react";
import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CollectionTierGrid } from "@/components/sections/CollectionTierGrid";
import { ProductionStageSwitcher } from "@/components/sections/ProductionStageSwitcher";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { POOJA_ROOM_TIERS } from "@/data/catalog";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Bespoke Marble Pooja Room Designs",
  description:
    "Full-room marble pooja sanctuaries and wall-integrated shrine layouts planned in 3D before crafting.",
  alternates: { canonical: "/pooja-rooms" },
};

export default function PoojaRoomsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Pooja Rooms", path: "/pooja-rooms" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow="Dedicated Sanctuary Architecture"
        heading="Bespoke Marble Pooja Rooms"
        subheading="Full-wall panels, lattice screens, and integrated storage coordinated harmoniously with your home interiors."
        image={asset(asset("/media/photos/DR9marQEseb-800.webp"))}
        imageAlt="Dedicated marble pooja room sanctuary elevation"
        primaryCtaLabel="Plan Your Pooja Room"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="For Interior Designers"
        secondaryCtaHref="/for-designers"
      />
      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>
      <CollectionTierGrid
        heading="Pooja Room Spatial Configurations"
        subheading="From compact apartment recesses to dedicated luxury prayer rooms—every elevation is drafted to your verified measurements."
        items={POOJA_ROOM_TIERS}
      />
      <ProductionStageSwitcher />
      <ComparisonTable />
      <ConsultationForm initialConfiguration="Dedicated Pooja Room Suite" />
    </>
  );
}
