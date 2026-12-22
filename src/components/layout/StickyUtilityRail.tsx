"use client";

import React from "react";
import Link from "next/link";
import { Instagram, MessageCircle, Phone } from "lucide-react";
import { brandConfig } from "@/data/brand";

/**
 * Contact affordances.
 *
 * Desktop (md+): the two right-edge vertical tabs (Collections, Contact Us).
 * Mobile: one docked bottom action bar instead of stacked right-edge tabs — the
 * old `top-[max(465px,76%)]` tab sat on top of the "Explore Temple
 * Configurations" button at 390x844. A docked bar can never collide with page
 * content, and the in-flow spacer below keeps the last section clear of it.
 *
 * Phone / WhatsApp actions render only when a confirmed number is configured.
 */
export function StickyUtilityRail() {
  const { phone, phoneConfirmed, whatsappDigits, whatsappConfirmed } = brandConfig.contact;
  const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : null;
  const waHref =
    whatsappConfirmed && whatsappDigits
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
          `Hello ${brandConfig.name}, I would like to enquire about a custom marble temple.`,
        )}`
      : null;

  return (
    <>
      {/* Desktop: Collections tab */}
      <div className="hidden md:block fixed right-0 top-[200px] z-[95] rounded-l-xl border border-r-0 border-[#e0e0e0] bg-white shadow-[-2px_0_10px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:-translate-x-1">
        <Link
          href="/marble-temples"
          className="flex flex-col items-center justify-center px-2 py-3.5 text-[#1a1714]"
        >
          <span className="mm-vertical-label whitespace-nowrap text-sm font-semibold uppercase tracking-[1px]">
            Collections
          </span>
        </Link>
      </div>

      {/* Desktop: Contact Us tab */}
      <div className="hidden md:flex fixed right-0 top-[65%] -translate-y-1/2 z-[95] rounded-l-xl border border-r-0 border-[#8f6505] bg-[#8f6505] text-white shadow-[-2px_0_12px_rgba(143,101,5,0.28)] transition-[transform,background-color] duration-200 hover:-translate-x-1 hover:bg-[#755204]">
        <Link
          href="/contact"
          className="flex flex-col items-center justify-center px-2.5 py-4 text-white"
        >
          <span className="mm-vertical-label whitespace-nowrap text-sm font-semibold uppercase tracking-[1px]">
            Contact Us
          </span>
        </Link>
      </div>

      {/* Mobile: docked action bar */}
      <nav
        aria-label="Quick contact"
        className="md:hidden fixed inset-x-0 bottom-0 z-[95] border-t border-[#e8dcc2] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_14px_rgba(0,0,0,0.10)] backdrop-blur"
      >
        <div className="grid grid-cols-3 divide-x divide-[#efe6d2]">
          {phoneConfirmed && telHref ? (
            <a
              href={telHref}
              className="flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 py-2 text-[#1a1714]"
            >
              <Phone className="h-4 w-4 text-[#8f6505]" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">Call</span>
            </a>
          ) : (
            <a
              href={brandConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 py-2 text-[#1a1714]"
            >
              <Instagram className="h-4 w-4 text-[#8f6505]" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">DM Us</span>
            </a>
          )}

          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 py-2 text-[#1a1714]"
            >
              <MessageCircle className="h-4 w-4 text-[#8f6505]" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">WhatsApp</span>
            </a>
          ) : (
            <a
              href={brandConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 py-2 text-[#1a1714]"
            >
              <Instagram className="h-4 w-4 text-[#8f6505]" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">Instagram</span>
            </a>
          )}

          <Link
            href="/#enquire"
            className="flex min-h-[58px] flex-col items-center justify-center gap-1 bg-[#8f6505] px-1 py-2 text-white"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em]">Free 3D Plan</span>
          </Link>
        </div>
      </nav>

      {/* In-flow spacer so the docked bar never covers the end of the page on mobile */}
      <div aria-hidden="true" className="h-[58px] md:hidden" />
    </>
  );
}
