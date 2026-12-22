import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { brandConfig } from "@/data/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${brandConfig.name} handles consultation inquiry details submitted via this website.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  return (
    <div className="bg-white pt-28 pb-20 px-5">
      <BreadcrumbJsonLd items={crumbs} />
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 text-3xl font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#6b6257]">
          Entity: {brandConfig.name} ({brandConfig.handle})
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#4a443c]">
          <section>
            <h2 className="text-lg font-semibold text-[#1a1714]">
              1. Information You Provide
            </h2>
            <p className="mt-2">
              When you submit a consultation request, we collect only the details you enter—such as your name, city/postal code, contact telephone/WhatsApp or email address, project role, and preferred room measurements—solely to respond to your custom marble temple enquiry.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1a1714]">
              2. How Enquiry Information Is Used
            </h2>
            <p className="mt-2">
              Submitted enquiries are transmitted exclusively to the studio consultation inbox configured by {brandConfig.name}. We do not sell personal data to third-party brokers or publish private customer phone numbers, addresses, or room photographs without separate written permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1a1714]">
              3. Third-Party Links
            </h2>
            <p className="mt-2">
              Links to our official Instagram profile ({brandConfig.instagramUrl}) or optional WhatsApp links are governed by those platforms&apos; own privacy terms once you navigate away from this site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1a1714]">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2">
              To request correction or deletion of a consultation enquiry, contact us via our{" "}
              <Link href="/contact" className="font-semibold text-[#8f6505] hover:underline">
                Contact page
              </Link>{" "}
              or message {brandConfig.handle} directly on Instagram.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
