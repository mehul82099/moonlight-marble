import type { NextConfig } from "next";

/**
 * Two build targets from one repo:
 *  - GitHub Pages (static):  NEXT_STATIC_EXPORT=1
 *  - container (standalone): default
 * NEXT_BASE_PATH lets the same build serve from a sub-path; GitHub Pages project
 * sites live at /<repo>, so the Pages workflow sets it to /moonlight-marble.
 */
const basePath = process.env.NEXT_BASE_PATH?.replace(/\/+$/, "") || "";
const staticExport = process.env.NEXT_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  basePath: basePath || undefined,
  // With output: "export" Next already prefixes _next assets with basePath.
  assetPrefix: !staticExport && basePath ? basePath : undefined,
  output: staticExport ? "export" : "standalone",
  trailingSlash: staticExport ? true : undefined,
  images: {
    unoptimized: staticExport,
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
};

export default nextConfig;
