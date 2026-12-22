import React from "react";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { FiveStepProcessSheet } from "@/components/sections/FiveStepProcessSheet";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { FIVE_STEP_PROCESS } from "@/data/content";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "How Custom 3D Temple Design Works",
  description:
    "Discover the 5-step Moonlight Star Marble Hub workflow from initial room dimensions and 3D concept approval to protective delivery.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "How It Works", path: "/how-it-works" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow="Transparent Consultation Process"
        heading="How Your Custom Marble Temple Works"
        subheading="Five structured stages from sharing room measurements to 3D visualization, crafting updates, and coordinated delivery."
        image={asset(asset("/media/photos/DX10cmlSZUY-800.webp"))}
        imageAlt="2D and 3D marble temple architectural design process"
        primaryCtaLabel="Start Step 1 Consultation"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="Explore Configurations"
        secondaryCtaHref="/marble-temples"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>

      {/* Circular 5-step quick flow strip (matches reference .crV0ba_stapsection) */}
      <section className="bg-white py-12 px-5">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center text-2xl font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
            Five Milestones at a Glance
          </h2>
          <div className="mm-snap-scroll mt-8 flex items-start justify-start lg:justify-center gap-6 overflow-x-auto pb-4">
            {FIVE_STEP_PROCESS.map((s, idx) => (
              <React.Fragment key={s.step}>
                <div className="flex w-40 shrink-0 flex-col items-center text-center">
                  <div className="grid h-24 w-24 place-items-center rounded-full border border-[#d6c5a0] bg-[#fffbf0] text-2xl font-semibold text-[#8f6505] tabular-nums shadow-sm">
                    0{s.step}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#1a1714]">
                    {s.title}
                  </p>
                  <p className="mt-1 text-xs text-[#5e564c]">{s.stageTag}</p>
                </div>
                {idx < FIVE_STEP_PROCESS.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block mt-10 h-5 w-5 shrink-0 text-[#b8860b]"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <FiveStepProcessSheet />
      <ComparisonTable />
      <ConsultationForm />
    </>
  );
}
