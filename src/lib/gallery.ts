import fs from "node:fs";
import path from "node:path";
import { PHOTOS, type Photo } from "@/data/photos";

/**
 * Gallery ordering is data-driven, not hand-sorted.
 *
 * `content/instagram-viewcounts.json` is the interface with the refresh job: a
 * small JSON array of { shortcode, url, views, type }. Refreshing it (and
 * committing the new version, which rebuilds the site) re-orders the gallery
 * with no code change. Nothing in the app calls Instagram at runtime, and no
 * crawler lives in this repo.
 *
 * The build never fails on this file: if it is missing, unreadable, empty or
 * malformed, the gallery falls back to the manifest order in `src/data/photos.ts`
 * and every photo still renders. If the file is older than STALE_AFTER_DAYS the
 * gallery still uses it, and the returned `stale` flag lets the page say so.
 */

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

const VIEWCOUNT_FILE = path.join(process.cwd(), "content", "instagram-viewcounts.json");
const STALE_AFTER_DAYS = 45;

function readViewCounts(): {
  counts: Map<string, number | null>;
  capturedAt: string | null;
} {
  try {
    const raw = fs.readFileSync(VIEWCOUNT_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { counts: new Map(), capturedAt: null };

    const counts = new Map<string, number | null>();
    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const rec = entry as Record<string, unknown>;
      const shortcode = typeof rec.shortcode === "string" ? rec.shortcode : null;
      if (!shortcode) continue;
      const views = typeof rec.views === "number" && Number.isFinite(rec.views) ? rec.views : null;
      counts.set(shortcode, views);
    }
    if (counts.size === 0) return { counts, capturedAt: null };

    let capturedAt: string | null = null;
    try {
      capturedAt = fs.statSync(VIEWCOUNT_FILE).mtime.toISOString();
    } catch {
      capturedAt = null;
    }
    return { counts, capturedAt };
  } catch {
    return { counts: new Map(), capturedAt: null };
  }
}

/**
 * Photos ordered by view count, highest first. Photos Instagram reports no count
 * for keep their manifest order and sit at the end — they are still real product
 * shots, so they are never dropped.
 */
export function getGallery(limit?: number): GalleryResult {
  const { counts, capturedAt } = readViewCounts();
  const haveCounts = counts.size > 0;

  const items: GalleryItem[] = PHOTOS.map((photo) => ({
    ...photo,
    views: counts.has(photo.shortcode) ? (counts.get(photo.shortcode) ?? null) : null,
  }));

  items.sort((a, b) => {
    if (!haveCounts) return a.order - b.order;
    if (a.views === null && b.views === null) return a.order - b.order;
    if (a.views === null) return 1;
    if (b.views === null) return -1;
    if (b.views !== a.views) return b.views - a.views;
    return a.order - b.order;
  });

  const ageDays = capturedAt ? (Date.now() - Date.parse(capturedAt)) / 86_400_000 : Infinity;

  return {
    items: typeof limit === "number" ? items.slice(0, limit) : items,
    source: haveCounts ? "viewcounts" : "manifest",
    stale: ageDays > STALE_AFTER_DAYS,
    capturedAt,
  };
}

/** Rounded the way Instagram rounds a tile count: 831K, 24.2K, 1.2M. Never false precision. */
export function formatViews(views: number): string {
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (views >= 100_000) return `${Math.round(views / 1_000)}K`;
  if (views >= 1_000) return `${(views / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return `${views}`;
}
