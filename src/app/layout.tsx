import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { brandConfig } from "@/data/brand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StickyUtilityRail } from "@/components/layout/StickyUtilityRail";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";
import { asset } from "@/lib/asset";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fffbf0",
};

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.siteUrl),
  title: {
    default: `${brandConfig.name} | Website Preview - Luxury Marble Temples`,
    template: `%s | ${brandConfig.name}`,
  },
  description:
    "Preview website prepared for Moonlight Star Marble Hub (@moonlightstarmarblehub): bespoke marble temples, pooja rooms and custom 3D sanctuary design. An unofficial preview build, not an official site.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: brandConfig.name,
    title: `${brandConfig.name} | Website Preview`,
    description:
      "Unofficial preview build prepared for Moonlight Star Marble Hub. Bespoke marble temples and pooja rooms.",
    url: brandConfig.siteUrl,
    images: [
      {
        url: asset("/media/photos/hero-1920.webp"),
        width: 1920,
        height: 1080,
        alt: `${brandConfig.name} Carved white marble temple`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brandConfig.name} | Luxury Marble Temples`,
    description:
      "Custom 3D marble temple and pooja room sanctuary design consultations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jost.variable}>
      <head>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#1a1714]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-[#1a1714] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <div className="w-full bg-[#1a1714] px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#f2d675]">
          Preview build prepared for {brandConfig.name} · unofficial, not affiliated
        </div>
        <SiteHeader />
        <StickyUtilityRail />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
