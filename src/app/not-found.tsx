import React from "react";
import Link from "next/link";
import { brandConfig } from "@/data/brand";

export default function NotFound() {
  return (
    <div className="bg-[#fffbf0] px-5 pt-32 pb-24">
      <div className="mx-auto max-w-xl rounded-xl border border-[#e8dcc2] bg-white p-10 text-center shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6505]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 text-3xl font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
          Sanctuary Page Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4a443c]">
          The page you requested could not be located on {brandConfig.name}. Explore our temple configurations or request a custom 3D consultation below.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="mm-btn-gold">
            Return Home
          </Link>
          <Link href="/marble-temples" className="mm-btn-outline-gold">
            Explore Temples
          </Link>
          <Link href="/contact" className="mm-btn-dark">
            Contact Studio
          </Link>
        </div>
      </div>
    </div>
  );
}
