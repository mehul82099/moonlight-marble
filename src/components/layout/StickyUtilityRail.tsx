"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Instagram, Phone, X } from "lucide-react";
import { brandConfig } from "@/data/brand";

/**
 * Right-edge fixed vertical sticky tabs matching the audited reference site's
 * `.shop-sticky`, `.contact-us-desktop`, `.icons`, and `.ZT_SfW_stickyContainer`.
 * Phone button renders ONLY if a client-confirmed telephone number is configured.
 */
export function StickyUtilityRail() {
  const [mobileExpertVisible, setMobileExpertVisible] = useState(true);

  return (
    <>
      {/* Top white pill: Collections (matches .shop-sticky) */}
      <div className="fixed right-0 top-[140px] md:top-[200px] z-[95] rounded-l-xl border border-r-0 border-[#e0e0e0] bg-white shadow-[-2px_0_10px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:-translate-x-1">
        <Link
          href="/marble-temples"
          className="flex flex-col items-center justify-center px-2 py-3.5 text-[#1a1714]"
        >
          <span className="mm-vertical-label whitespace-nowrap text-xs md:text-sm font-semibold uppercase tracking-[1px]">
            Collections
          </span>
        </Link>
      </div>

      {/* Desktop gold pill: Contact Us (matches .contact-us-desktop) */}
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

      {/* Mobile dismissible Talk to an Expert tab (matches .ZT_SfW_stickyContainer) */}
      {mobileExpertVisible && (
        <div className="md:hidden fixed right-0 top-[248px] z-[95] flex flex-col items-center rounded-l-xl border border-r-0 border-[#e0e0e0] bg-white text-[#1a1714] shadow-[-2px_0_10px_rgba(0,0,0,0.14)]">
          <button
            type="button"
            aria-label="Dismiss consultation tab"
            onClick={() => setMobileExpertVisible(false)}
            className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center text-[#595249] hover:text-[#1a1714]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <Link href="/#enquire" className="px-2 pt-7 pb-3.5">
            <span className="mm-vertical-label whitespace-nowrap text-xs font-semibold uppercase tracking-[0.5px]">
              Free 3D Plan
            </span>
          </Link>
        </div>
      )}

      {/* Mobile bottom-right contact pill: Phone if confirmed, otherwise verified Instagram DM */}
      <div className="md:hidden fixed right-0 top-[max(465px,76%)] -translate-y-1/2 z-[95] rounded-l-xl border border-r-0 border-[#e0e0e0] bg-white text-[#1a1714] shadow-[-2px_0_10px_rgba(0,0,0,0.14)]">
        {brandConfig.contact.phoneConfirmed && brandConfig.contact.phone ? (
          <a
            href={`tel:${brandConfig.contact.phone}`}
            className="flex flex-col items-center justify-center gap-2 px-2 py-3 text-[#1a1714]"
          >
            <Phone className="h-4 w-4 text-[#8f6505]" aria-hidden="true" />
            <span className="mm-vertical-label whitespace-nowrap text-xs font-semibold uppercase tracking-[0.5px]">
              Call Us
            </span>
          </a>
        ) : (
          <a
            href={brandConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-2 px-2 py-3 text-[#1a1714]"
          >
            <Instagram className="h-4 w-4 text-[#8f6505]" aria-hidden="true" />
            <span className="mm-vertical-label whitespace-nowrap text-xs font-semibold uppercase tracking-[0.5px]">
              DM Us
            </span>
          </a>
        )}
      </div>
    </>
  );
}
