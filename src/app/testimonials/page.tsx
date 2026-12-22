import React from "react";
import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Client Testimonials & Stories",
  description:
    "Verified homeowner and interior designer experiences commissioned through Moonlight Star Marble Hub.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Client Reviews", path: "/testimonials" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow="Homeowner & Designer Feedback"
        heading="Client Sanctuary Stories"
        subheading="Verified project testimonials published only with direct customer review confirmation and consent."
        image={asset(asset("/media/photos/DIUdvpgzVFO-800.webp"))}
        imageAlt="Custom pillared marble home temple elevation"
        primaryCtaLabel="Start Your Consultation"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="Explore Configurations"
        secondaryCtaHref="/marble-temples"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>

      <TestimonialSection omitWhenEmpty={false} />
      <ConsultationForm />
    </>
  );
}
