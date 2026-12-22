import React from "react";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { brandConfig } from "@/data/brand";
import { FOOTER_COLUMNS } from "@/data/navigation";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-40 bg-[#090807] pt-14 pb-8 text-white">
      <div className="mx-auto max-w-[1380px] px-5 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={brandConfig.logoPath}
                alt={`${brandConfig.name} monogram`}
                width={56}
                height={56}
                className="h-14 w-14 rounded-lg object-contain"
              />
              <div>
                <p translate="no" className="text-base font-semibold uppercase tracking-[0.12em] text-white">
                  {brandConfig.name}
                </p>
                <p className="text-xs tracking-[0.08em] text-[#e5c158]">
                  {brandConfig.handle}
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#d4d0c8]">
              Bespoke marble temples, dedicated pooja room architecture, and custom 3D sanctuary design consultations.
            </p>

            {/* Only render verified or client-confirmed contact details */}
            <div className="space-y-2 text-sm text-[#e6e1d6]">
              <a
                href={brandConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#f2d675] hover:underline"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Instagram: {brandConfig.handle}</span>
              </a>

              {brandConfig.contact.addressConfirmed && brandConfig.contact.address && (
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" aria-hidden="true" />
                  <span>{brandConfig.contact.address}</span>
                </p>
              )}
              {brandConfig.contact.phoneConfirmed && brandConfig.contact.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#d4af37]" aria-hidden="true" />
                  <a href={`tel:${brandConfig.contact.phone}`} className="hover:underline">
                    {brandConfig.contact.phone}
                  </a>
                </p>
              )}
              {brandConfig.contact.emailConfirmed && brandConfig.contact.email && (
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#d4af37]" aria-hidden="true" />
                  <a href={`mailto:${brandConfig.contact.email}`} className="hover:underline">
                    {brandConfig.contact.email}
                  </a>
                </p>
              )}
            </div>
          </div>

          {/* 4 Navigation Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.08em] text-white">
                {col.title}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#d4d0c8] transition-colors hover:text-[#f2d675]"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[#d4d0c8] transition-colors hover:text-[#f2d675]"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Service Focus Strip */}
        <div className="mt-10 border-t border-white/15 pt-6 text-sm text-[#d4d0c8]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-semibold uppercase tracking-[0.08em] text-white">
              Architectural Focus:
            </span>
            <Link href="/marble-temples" className="hover:text-[#f2d675]">
              Marble Home Temples
            </Link>
            <span aria-hidden="true" className="text-white/40">|</span>
            <Link href="/pooja-rooms" className="hover:text-[#f2d675]">
              Dedicated Pooja Rooms
            </Link>
            <span aria-hidden="true" className="text-white/40">|</span>
            <Link href="/how-it-works" className="hover:text-[#f2d675]">
              Custom 3D Sanctuary Elevations
            </Link>
            <span aria-hidden="true" className="text-white/40">|</span>
            <Link href="/custom-sanctuaries" className="hover:text-[#f2d675]">
              Jain &amp; Architectural Commissions
            </Link>
            <span aria-hidden="true" className="text-white/40">|</span>
            <Link href="/international" className="hover:text-[#f2d675]">
              Domestic &amp; Global Enquiries
            </Link>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-8 border-t border-white/80 pt-5 text-center text-sm text-white">
          All Rights Reserved &copy; {year} {brandConfig.name} ({brandConfig.handle})
        </div>

        {/* Editorial SEO Overview matching reference footer structure without fabricated claims */}
        <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm leading-relaxed text-[#bcb7ad]">
          <div>
            <h3 className="text-base font-semibold text-[#e6e1d6]">
              Bespoke Marble Temples &amp; Custom 3D Sanctuary Design
            </h3>
            <p className="mt-1">
              {brandConfig.name} creates custom-proportioned marble home temples and tranquil pooja rooms shaped around your wall width, ceiling height, and daily worship traditions. Every commission starts with clear room measurements and a collaborative 3D visualization workflow before crafting begins.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#e6e1d6]">
              Guided Consultation for Homes &amp; Interior Designers
            </h3>
            <p className="mt-1">
              Whether planning a compact apartment niche, a classic fluted-pillar home mandir, or a dedicated architectural pooja suite, share your dimensions through our consultation form or connect via Instagram ({brandConfig.handle}) for personalized layout guidance and project-specific quotations.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
