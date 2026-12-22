import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Instagram } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { WorkshopShowcase } from "@/components/sections/WorkshopShowcase";
import { FiveStepProcessSheet } from "@/components/sections/FiveStepProcessSheet";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { brandConfig } from "@/data/brand";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "About Moonlight Star Marble Hub",
  description:
    "Learn how Moonlight Star Marble Hub approaches luxury marble temples and custom 3D sanctuary design consultations.",
  alternates: { canonical: "/about" },
};

const STUDIO_PRINCIPLES = [
  "3D architectural elevation planning before stone cutting starts",
  "Proportion-led scaling around your room wall width, depth, and ceiling clearance",
  "Direct coordination for both homeowners and interior design studios",
  "Transparent quotation and milestone visual updates shared prior to dispatch",
];

export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow={`${brandConfig.name} · ${brandConfig.handle}`}
        heading="About Moonlight Star Marble Hub"
        subheading="Creating calm, architecturally balanced marble home temples and dedicated pooja spaces through custom 3D consultation."
        image={asset(asset("/media/photos/DQmDZmIks0R-800.webp"))}
        imageAlt="Moonlight Star Marble Hub studio elevation philosophy"
        primaryCtaLabel="Book a Consultation"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="Visit Instagram"
        secondaryCtaHref="/contact"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="bg-white py-14 px-5 lg:px-12">
        <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6505]">
              Our Approach
            </p>
            <h2 className="text-2xl md:text-[2rem] font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
              Designed First in 3D Around Your Home
            </h2>
            <p className="text-base leading-relaxed text-[#4a443c]">
              {brandConfig.name} ({brandConfig.handle}) specializes in luxury marble temples conceived through custom 3D architectural visualization before craftsmanship begins.
            </p>
            <p className="text-base leading-relaxed text-[#4a443c]">
              Rather than forcing standard dimensions into unique living spaces, every consultation begins with your actual wall measurements, idol seating plan, and aesthetic preferences.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm sm:text-base text-[#3a352e]">
              {STUDIO_PRINCIPLES.map((principle) => (
                <li key={principle} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]"
                    aria-hidden="true"
                  />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-4">
              <Link href="/marble-temples" className="mm-btn-gold">
                Explore Marble Temples
              </Link>
              <a
                href={brandConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mm-btn-outline-gold"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Follow {brandConfig.handle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#e8dcc2] bg-[#fffbf0] p-3 shadow-sm">
              <img
                src={asset(asset("/media/photos/DQmDZmIks0R-800.webp"))}
                alt="Architectural temple proportion and carving elevation illustration"
                width={1200}
                height={900}
                className="h-auto w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <WorkshopShowcase />
      <FiveStepProcessSheet />
      <ConsultationForm />
    </>
  );
}
