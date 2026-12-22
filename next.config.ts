import type { NextConfig } from "next";

/**
 * NEXT_BASE_PATH lets the same build serve from a sub-path (the preview runs at
 * /moonlight on the existing edge). Empty in local dev.
 */
const basePath = process.env.NEXT_BASE_PATH?.replace(/\/+$/, "") || "";

const nextConfig: NextConfig = {
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
};

export default nextConfig;
