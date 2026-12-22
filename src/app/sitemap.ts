import type { MetadataRoute } from "next";
import { brandConfig } from "@/data/brand";

export const dynamic = "force-dynamic";

const PUBLIC_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/marble-temples", priority: 0.9 },
  { path: "/pooja-rooms", priority: 0.9 },
  { path: "/how-it-works", priority: 0.9 },
  { path: "/international", priority: 0.85 },
  { path: "/for-designers", priority: 0.85 },
  { path: "/custom-sanctuaries", priority: 0.85 },
  { path: "/about", priority: 0.8 },
  { path: "/faq", priority: 0.75 },
  { path: "/contact", priority: 0.85 },
  { path: "/testimonials", priority: 0.6 },
  { path: "/privacy-policy", priority: 0.4 },
  { path: "/terms-and-conditions", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.SITE_URL?.replace(/\/+$/, "") || brandConfig.siteUrl;
  const now = new Date();
  return PUBLIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.path === "/" ? "weekly" : "monthly",
    priority: route.priority,
  }));
}
