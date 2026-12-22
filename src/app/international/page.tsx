import React from "react";
import type { Metadata } from "next";
import { Globe, PackageCheck, ShieldCheck } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { FiveStepProcessSheet } from "@/components/sections/FiveStepProcessSheet";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { brandConfig } from "@/data/brand";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Worldwide Marble Temple Enquiries & Dispatch Planning",
  description:
    "Explore custom 3D marble temple consultations, modular protective crating, and international delivery inquiries with Moonlight Star Marble Hub.",
  alternates: { canonical: "/international" },
};

const INTERNATIONAL_PILLARS = [
  {
    icon: Globe,
    title: "Pre-Build 3D Spatial Alignment",
    detail:
      "Confirm every wall width, ceiling height, and doorway clearance remotely in 3D before carving begins, helping international residences avoid costly site surprises.",
  },
  {
    icon: PackageCheck,
    title: "Numbered Modular Crating",
    detail:
      "Custom sanctuaries are engineered in logical modular panels with protective crating and step-by-step assembly sequence coordination confirmed per order.",
  },
  {
    icon: ShieldCheck,
    title: "Destination-Specific Terms",
    detail:
      "Shipping zones, customs documentation requirements, freight lead times, and remote or local installation options are confirmed individually in writing prior to commissioning.",
  },
];

export default function InternationalPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "International", path: "/international" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow="Global Consultation & Crating Inquiries"
        heading="Worldwide Marble Temple Planning"
        subheading={`Start with a custom 3D architectural layout designed around your residence, with shipping and crating terms confirmed per destination by ${brandConfig.name}.`}
        image={asset(asset("/media/photos/DRZkHgnEiVv-800.webp"))}
        imageAlt="Protective modular crating concept for custom marble temple dispatch"
        primaryCtaLabel="Request International Quote"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="How It Works"
        secondaryCtaHref="/how-it-works"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="bg-white py-14 px-5 lg:px-12">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl md:text-[2rem] font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
              Planned for International Homes
            </h2>
            <p className="mt-3 text-base text-[#4a443c]">
              While {brandConfig.name}&apos;s profile notes worldwide shipping for global homeowners, specific destination freight scope, lead times, and import responsibilities are confirmed directly in your written project quote.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INTERNATIONAL_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-[#e8dcc2] bg-[#fffbf0] p-6"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#fff2d9] text-[#8f6505]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#1a1714]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a443c]">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FiveStepProcessSheet />
      <ComparisonTable />
      <ConsultationForm initialConfiguration="International Custom Temple Enquiry" />
    </>
  );
}
