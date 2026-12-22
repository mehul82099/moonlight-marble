import React from "react";
import Link from "next/link";
import { Instagram, Quote, Star } from "lucide-react";
import { approvedTestimonials } from "@/data/testimonials";
import { brandConfig } from "@/data/brand";

/**
 * Renders live client testimonials ONLY when `approvedTestimonials` contains
 * verified, consented entries. On the homepage (`omitWhenEmpty=true`), returns
 * `null` when empty so no unverified claims or placeholder reviews appear.
 */
export function TestimonialSection({
  omitWhenEmpty = true,
}: {
  omitWhenEmpty?: boolean;
}) {
  if (approvedTestimonials.length === 0) {
    if (omitWhenEmpty) return null;

    return (
      <section className="bg-[#fffbf0] py-16 px-4 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-xl border border-[#e8dcc2] bg-white p-8 text-center shadow-sm">
          <Quote className="mx-auto h-8 w-8 text-[#b8860b]" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-semibold text-[#1a1714]">
            Verified Client Stories Coming Soon
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4a443c]">
            {brandConfig.name} publishes customer testimonials only with explicit client verification and publication consent. Approved installation stories will appear here once client submissions are confirmed.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/#enquire" className="mm-btn-gold">
              Request a Consultation
            </Link>
            <a
              href={brandConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mm-btn-outline-gold"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Visit {brandConfig.handle}</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="client-testimonials-heading"
      className="bg-[#fffbf0] py-16 px-4 lg:px-8"
    >
      <div className="mx-auto max-w-[1280px]">
        <h2
          id="client-testimonials-heading"
          className="text-center text-2xl md:text-[2rem] font-semibold uppercase tracking-[0.08em] text-[#1a1714]"
        >
          Client Stories
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {approvedTestimonials.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#e8dcc2] bg-white p-6 shadow-sm"
            >
              <div>
                {typeof item.rating === "number" && (
                  <div className="mb-3 flex gap-1 text-[#b8860b]" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                )}
                <p className="text-base leading-relaxed text-[#4a443c]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 border-t border-[#f1e9d8] pt-3 text-sm">
                <strong className="block font-semibold text-[#1a1714]">
                  {item.displayName}
                </strong>
                {item.productMentioned && (
                  <span className="text-xs text-[#8f6505]">{item.productMentioned}</span>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
