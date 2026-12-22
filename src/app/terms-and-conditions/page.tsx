import React from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { brandConfig } from "@/data/brand";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `General consultation, custom 3D visualization, and ordering terms notice for ${brandConfig.name}.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms-and-conditions" },
  ];

  return (
    <div className="bg-white pt-28 pb-20 px-5">
      <BreadcrumbJsonLd items={crumbs} />
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 text-3xl font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-[#6b6257]">
          Entity: {brandConfig.name} ({brandConfig.handle})
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#4a443c]">
          <section>
            <h2 className="text-lg font-semibold text-[#1a1714]">
              1. Architectural Concepts &amp; Natural Stone Variation
            </h2>
            <p className="mt-2">
              Visual elevations shown on this website illustrate bespoke design directions. Because custom marble temples are carved to order from natural stone, exact grain, veining, measurements, pricing, and delivery timelines are established solely in a written project quotation confirmed directly with {brandConfig.name}.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1a1714]">
              2. Custom 3D Design &amp; Production Approval
            </h2>
            <p className="mt-2">
              Any 3D visualization fees, revision allowances, milestone payments, crating scope, and domestic or international transit responsibilities are defined in writing at the time of commission acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1a1714]">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              Original brand marks, bespoke 3D concepts, and layout assets on this site belong to {brandConfig.name} or their licensed creators and may not be reproduced commercially without prior written consent.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
