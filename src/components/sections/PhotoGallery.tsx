import React from "react";
import { Play } from "lucide-react";
import { formatViews, getGallery } from "@/lib/gallery";

/**
 * Real project photos from @moonlightstarmarblehub, ordered by Instagram view
 * count (see src/lib/gallery.ts). Server component: the order is resolved at
 * build time, so committing a refreshed content/instagram-viewcounts.json
 * re-orders the gallery on the next build without touching this file.
 */
export function PhotoGallery({
  limit = 12,
  heading = "Recent Work From the Workshop",
  intro = "Carved marble temples and pooja rooms built for homes in India and shipped worldwide. Ordered by the posts our audience watched most.",
  id = "recent-work",
}: {
  limit?: number;
  heading?: string;
  intro?: string;
  id?: string;
}) {
  const { items, source, stale } = getGallery(limit);
  if (items.length === 0) return null;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="bg-[#fffbf0] py-16 px-4 lg:px-16">
      <div className="mx-auto max-w-[1280px]">
        <h2
          id={`${id}-heading`}
          className="mm-heading-balance text-center text-2xl md:text-[2.1rem] font-semibold uppercase tracking-[0.12em] text-[#1a1714]"
        >
          {heading}
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-center text-sm sm:text-base text-[#4a443c]">{intro}</p>

        <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {items.map((photo) => (
            <li key={photo.shortcode} className="group">
              <a
                href={photo.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1a1714]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.card}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  {photo.type === "reel" && (
                    <span className="absolute left-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white">
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">Reel</span>
                    </span>
                  )}
                  {photo.views !== null && (
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white">
                      {formatViews(photo.views)} views
                    </span>
                  )}
                </div>
              </a>
            </li>
          ))}
        </ul>

        {source === "manifest" && (
          <p className="mt-6 text-center text-xs text-[#6b6357]">
            Gallery shown in workshop order. View counts update on the next build.
          </p>
        )}
        {source === "viewcounts" && stale && (
          <p className="mt-6 text-center text-xs text-[#6b6357]">
            View counts were last refreshed more than {45} days ago.
          </p>
        )}
      </div>
    </section>
  );
}
