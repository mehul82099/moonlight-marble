import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { brandConfig } from "@/data/brand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StickyUtilityRail } from "@/components/layout/StickyUtilityRail";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";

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
    default: `${brandConfig.name} | Luxury Marble Temples & Custom 3D Sanctuary Design`,
    template: `%s | ${brandConfig.name}`,
  },
  description:
    "Explore bespoke luxury marble temples, home pooja rooms, and custom 3D sanctuary design consultations with Moonlight Star Marble Hub (@moonlightstarmarblehub).",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: brandConfig.name,
    title: `${brandConfig.name} | Luxury Marble Temples & Custom 3D Sanctuary Design`,
    description:
      "Bespoke luxury marble temples and custom 3D sanctuary design consultations from Moonlight Star Marble Hub.",
    url: brandConfig.siteUrl,
    images: [
      {
        url: "/media/hero-sanctuary.svg",
        width: 1920,
        height: 1080,
        alt: `${brandConfig.name} marble temple elevation illustration`,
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
