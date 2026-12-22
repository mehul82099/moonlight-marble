"use client";

import React, { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application route error:", error.message);
  }, [error]);

  return (
    <div className="bg-[#fffbf0] px-5 pt-32 pb-24">
      <div className="mx-auto max-w-xl rounded-xl border border-[#e8dcc2] bg-white p-10 text-center shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6505]">
          Unexpected Issue
        </p>
        <h1 className="mt-3 text-2xl font-semibold uppercase tracking-[0.08em] text-[#1a1714]">
          Something Went Wrong
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4a443c]">
          We were unable to display this view right now. Please try reloading or return to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="mm-btn-gold cursor-pointer">
            Try Again
          </button>
          <Link href="/" className="mm-btn-outline-gold">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
