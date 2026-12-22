import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { brandConfig } from "@/data/brand";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.SITE_URL?.replace(/\/+$/, "") || brandConfig.siteUrl;
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
