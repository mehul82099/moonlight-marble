# Deliverable 12: SEO Metadata and Schema Matrix

**Canonical Strategy:** `alternates.canonical` via Next.js Metadata API resolved against `metadataBase` (`NEXT_PUBLIC_SITE_URL` / `brandConfig.siteUrl`).  
**Title Template:** `%s | Moonlight Star Marble Hub` (except homepage explicit full title).  
**Structured Data Strategy:** Strictly conservative, search-engine compliant JSON-LD implemented in `src/components/seo/JsonLd.tsx`:
- Global `Organization` (logo, official Instagram `sameAs`; `contactPoint` and `address` emitted **only** when client-confirmed environment flags are true)
- Global `WebSite`
- Per-page `BreadcrumbList` (`BreadcrumbJsonLd`) on all 12 secondary content routes
- Intentionally omitted: `FAQPage`, `HowTo`, and `AggregateRating` / `Review` rich-result schemas (omitted per `schema-markup` skill rules and because verified client ratings are currently unavailable)

---

## 1. Per-Route Metadata & Schema Matrix (`13` Indexed Routes + Utility Routes)

| Route | Title Tag | Meta Description Focus | Canonical Path | Schema Types Emitted | Indexable? |
| --- | --- | --- | --- | --- | --- |
| `/` | `Moonlight Star Marble Hub \| Luxury Marble Temples & Custom 3D Sanctuary Design` | Luxury marble temples, dedicated pooja room layouts, custom 3D consultations | `/` | `Organization`, `WebSite` | Yes |
| `/marble-temples` | `Luxury Marble Temples for Home \| Moonlight Star Marble Hub` | Custom-proportioned marble home temples with 3D visualization | `/marble-temples` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/pooja-rooms` | `Bespoke Marble Pooja Room Designs \| Moonlight Star Marble Hub` | Full-room marble pooja sanctuaries planned in 3D before crafting | `/pooja-rooms` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/how-it-works` | `How Custom 3D Temple Design Works \| Moonlight Star Marble Hub` | 5-step workflow from dimensions & 3D approval to protective delivery | `/how-it-works` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/international` | `Worldwide Marble Temple Enquiries & Dispatch Planning \| Moonlight Star Marble Hub` | Custom 3D marble temple consultations & modular crating inquiries | `/international` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/for-designers` | `For Interior Designers & Architects \| Moonlight Star Marble Hub` | Trade collaboration for custom 3D temple elevations & niche integration | `/for-designers` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/custom-sanctuaries` | `Custom 3D Architectural Sanctuaries \| Moonlight Star Marble Hub` | Bespoke architectural marble sanctuaries drafted from custom 3D elevations | `/custom-sanctuaries` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/about` | `About Moonlight Star Marble Hub \| Moonlight Star Marble Hub` | Philosophy centered on 3D proportion planning & verified brand identity | `/about` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/faq` | `Planning Guides & Frequently Asked Questions \| Moonlight Star Marble Hub` | Consultation sizing checklist, 3D preview flow, shipping inquiries | `/faq` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/contact` | `Contact & Book Custom 3D Temple Consultation \| Moonlight Star Marble Hub` | Consultation form & verified Instagram handle (`@moonlightstarmarblehub`) | `/contact` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/testimonials` | `Client Testimonials & Stories \| Moonlight Star Marble Hub` | Approved homeowner/designer stories (clean empty/pending notice until confirmed) | `/testimonials` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/privacy-policy` | `Privacy Policy \| Moonlight Star Marble Hub` | Enquiry data handling & third-party social/WhatsApp link notice | `/privacy-policy` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/terms-and-conditions` | `Terms & Conditions \| Moonlight Star Marble Hub` | Concept notice, natural stone variation, and written quote governance | `/terms-and-conditions` | `Organization`, `WebSite`, `BreadcrumbList` | Yes |
| `/robots.txt` | N/A (text/plain) | `Allow: /`, `Disallow: /api/`, `Sitemap: <siteUrl>/sitemap.xml` | — | — | Crawling directive |
| `/sitemap.xml` | N/A (application/xml) | Dynamic XML sitemap covering all 13 public routes | — | — | Sitemap index |
| `/api/enquiries` | N/A (JSON API) | Real Zod validation + fail-closed/live email/webhook transport | — | — | Disallowed in `robots.txt` |
| `/<unknown>` (404) | Root layout default | Custom sanctuary not-found guidance with navigation links | — | `Organization`, `WebSite` | HTTP 404 |

---

## 2. Social & Browser Metadata

- **OpenGraph (`RootLayout`):** `type: "website"`, `siteName: "Moonlight Star Marble Hub"`, `og:image: /media/hero-sanctuary.svg` (`1920x1080`).
- **Twitter Card (`RootLayout`):** `summary_large_image`.
- **Favicon / App Icon:** `src/app/icon.svg` (bespoke Moonlight Star Marble Hub monogram SVG).
- **Viewport (`RootLayout`):** `width: device-width`, `initialScale: 1`, `themeColor: "#fffbf0"`.
