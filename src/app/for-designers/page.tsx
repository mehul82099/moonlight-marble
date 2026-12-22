import React from "react";
import type { Metadata } from "next";
import { Compass, Layers, Ruler } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { WorkshopShowcase } from "@/components/sections/WorkshopShowcase";
import { FiveStepProcessSheet } from "@/components/sections/FiveStepProcessSheet";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { brandConfig } from "@/data/brand";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "For Interior Designers & Architects",
  description:
    "Partner with Moonlight Star Marble Hub for custom 3D marble temple elevations, niche integration, and trade coordination.",
  alternates: { canonical: "/for-designers" },
};

const TRADE_BENEFITS = [
  {
    icon: Ruler,
    title: "Exact Alcove & Millwork Coordination",
    detail:
      "Share CAD elevations, niche clearances, and adjacent storage joinery notes so the marble temple elevation integrates cleanly on site.",
  },
  {
    icon: Layers,
    title: "Pre-Production 3D Client Walkthroughs",
    detail:
      "Review arch geometry, backdrop proportions, pedestal heights, and backlit jali zoning in 3D before production starts.",
  },
  {
    icon: Compass,
    title: "Lighting & Electrical Readiness",
    detail:
      "Plan concealed conduit runs, warm cove pockets, and switch placement early alongside your site electrical drawing package.",
  },
];

export default function ForDesignersPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "For Designers", path: "/for-designers" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow="Trade & Architectural Collaboration"
        heading="Built Alongside Interior Designers & Architects"
        subheading={`Coordinate bespoke 3D marble mandir elevations, electrical lighting cues, and dimensional drawings directly with ${brandConfig.name}.`}
        image={asset(asset("/media/photos/DX10cmlSZUY-800.webp"))}
        imageAlt="2D and 3D architectural planning drawing for interior designers"
        primaryCtaLabel="Submit Designer Brief"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="Explore Configurations"
        secondaryCtaHref="/marble-temples"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="bg-white py-14 px-5 lg:px-12">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl md:text-[2rem] font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
              Designed to Integrate Seamlessly On Site
            </h2>
            <p className="mt-3 text-base text-[#4a443c]">
              Whether specifying a recessed living-room temple or a full prayer suite, share your interior concept board and wall measurements through the consultation form below.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRADE_BENEFITS.map((item) => {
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

      <WorkshopShowcase />
      <FiveStepProcessSheet />
      <ConsultationForm initialConfiguration="Interior Designer Trade Collaboration" />
    </>
  );
}
