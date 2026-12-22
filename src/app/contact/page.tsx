import React from "react";
import type { Metadata } from "next";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { brandConfig } from "@/data/brand";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Contact & Book Custom 3D Temple Consultation",
  description:
    "Send your room measurements and custom marble temple requirements to Moonlight Star Marble Hub (@moonlightstarmarblehub).",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ];

  const whatsappUrl = buildProductWhatsAppUrl({
    productTitle: "Custom Marble Temple Consultation",
  });

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <HeroBanner
        compact
        eyebrow={`Connect With ${brandConfig.name}`}
        heading="Start Your Custom Sanctuary Consultation"
        subheading="Share your wall measurements, space photographs, or interior designer brief for a tailored 3D marble temple discussion."
        image={asset(asset("/media/photos/hero-1920.webp"))}
        imageAlt="Moonlight Star Marble Hub consultation overview"
        primaryCtaLabel="Fill Consultation Form"
        primaryCtaHref="#enquire"
        secondaryCtaLabel="View How It Works"
        secondaryCtaHref="/how-it-works"
      />

      <div className="mx-auto max-w-[1200px] px-5 pt-8">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="bg-white py-12 px-5 lg:px-12">
        <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Verified Instagram DM Channel */}
          <div className="rounded-xl border border-[#e8dcc2] bg-[#fffbf0] p-6">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#fff2d9] text-[#8f6505]">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-[#1a1714]">
              Instagram Direct Message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a443c]">
              Verified brand profile: {brandConfig.handle}. Message our official Instagram handle or submit your project brief below.
            </p>
            <a
              href={brandConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#8f6505] hover:underline"
            >
              <span>Open {brandConfig.handle}</span>
            </a>
          </div>

          {/* Direct Phone / WhatsApp - Strictly shown only when client-confirmed */}
          <div className="rounded-xl border border-[#e8dcc2] bg-[#fffbf0] p-6">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#fff2d9] text-[#8f6505]">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-[#1a1714]">
              Phone &amp; WhatsApp Consultation
            </h2>
            {brandConfig.contact.phoneConfirmed && brandConfig.contact.phone ? (
              <p className="mt-2 text-sm text-[#4a443c]">
                <a
                  href={`tel:${brandConfig.contact.phone}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1a1714] hover:text-[#8f6505]"
                >
                  <Phone className="h-4 w-4 text-[#8f6505]" aria-hidden="true" />
                  <span>{brandConfig.contact.phone}</span>
                </a>
              </p>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-[#4a443c]">
                Share your preferred phone or WhatsApp number in the consultation form below and our team will reach out directly.
              </p>
            )}
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#0a6847] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#085338]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
          </div>

          {/* Email & Studio Location - Strictly shown only when client-confirmed */}
          <div className="rounded-xl border border-[#e8dcc2] bg-[#fffbf0] p-6">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#fff2d9] text-[#8f6505]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-[#1a1714]">
              Email &amp; Studio Coordinates
            </h2>
            {brandConfig.contact.emailConfirmed && brandConfig.contact.email ? (
              <p className="mt-2 text-sm">
                <a
                  href={`mailto:${brandConfig.contact.email}`}
                  className="font-semibold text-[#8f6505] hover:underline"
                >
                  {brandConfig.contact.email}
                </a>
              </p>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-[#4a443c]">
                All project enquiries submitted on this website are routed to our studio team once delivery credentials are active.
              </p>
            )}
            {brandConfig.contact.addressConfirmed && brandConfig.contact.address && (
              <p className="mt-3 flex items-start gap-2 text-xs text-[#4a443c]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8f6505]" aria-hidden="true" />
                <span>{brandConfig.contact.address}</span>
              </p>
            )}
          </div>
        </div>
      </section>

      <ConsultationForm />
    </>
  );
}
