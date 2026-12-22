import type { Photo } from "@/data/photos";

/** Types and formatting only — safe to import from client components (no node:fs). */
export interface GalleryItem extends Photo {
  /** Instagram view count for the post, or null when Instagram shows none. */
  views: number | null;
}

export interface GalleryResult {
  items: GalleryItem[];
  /** "viewcounts" when the JSON file was read, "manifest" when we fell back. */
  source: "viewcounts" | "manifest";
  stale: boolean;
  capturedAt: string | null;
}

/** Rounded the way Instagram rounds a tile count: 831K, 24.2K, 1.2M. Never false precision. */
export function formatViews(views: number): string {
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (views >= 100_000) return `${Math.round(views / 1_000)}K`;
  if (views >= 1_000) return `${(views / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return `${views}`;
}
