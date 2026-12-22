# Deliverable 1: Source-Access and Restrictions Report

**Audit Date:** 2026-12-21  
**Workspace:** `/workspace/moonlight-marble`

---

## 1. Interactive Browser Capability Check

- **Browser availability in environment:** `chromium`, `chromium-browser`, `google-chrome`, `firefox`, and `webkit` binaries are **not installed** (`which` returned `None`). System shared libraries required for headless Chromium (`libnss3`, `libgbm1`, `libgtk-3`, `libasound2`, `libX11`) are not present, and no interactive browser tool is exposed in this agent session.
- **Implication:** Both target URLs were inspected using ordinary, unauthenticated HTTP `GET` requests (`curl`), HTML/SSR/RSC payload parsing, stylesheet inspection, `robots.txt` / `sitemap.xml` discovery, and public web search (`search_web`)—never bypassing logins, rate limits, CAPTCHAs, or platform access controls. Live interactive DOM clicks, client-side JavaScript-fetched feeds, and pixel-level browser screenshot comparisons could not be executed in an interactive browser here and are recorded honestly below.

---

## 2. Reference Website Access (`https://www.tilakstonearts.com/`)

| Area | Access Method | Accessibility Status | Notes |
| --- | --- | --- | --- |
| `robots.txt` & `sitemap.xml` | Unauthenticated HTTP `GET` | **VERIFIED — Accessible** | Returned HTTP 200; 25 sitemap URLs indexed |
| Homepage & core templates (SSR HTML + RSC payloads) | Unauthenticated HTTP `GET` | **VERIFIED — Accessible** | 35 internal routes crawled, all returned HTTP 200 |
| Compiled CSS stylesheets (`37` chunks discovered; `15` homepage chunks analyzed = `600,796` bytes) | Unauthenticated HTTP `GET` | **VERIFIED — Accessible** | Exact color palette, font declarations, spacing, radii, breakpoints, and responsive rules verified |
| Client-side API-loaded feeds (projects grid tabs, client logo swiper, video testimonials, FAQs on `/faq`, team cards on `/about/team`, `/about/us`, `/testimonials`, Elfsight Instagram/Google widget embeds, Typeform/reCAPTCHA modals) | Unauthenticated HTTP `GET` (SSR only) | **UNAVAILABLE — Client-rendered / interactive only** | Rendered loading skeletons or empty containers in SSR HTML; interactive states could not be clicked without an interactive browser |
| Enquiry submission endpoints / real enquiry delivery | Not submitted (prohibited) | **UNINSPECTED — Not submitted** | Form DOM fields & MUI structure inspected passively; no real enquiries submitted to reference business |

---

## 3. Client Instagram Profile Access (`https://www.instagram.com/moonlightstarmarblehub/`)

| Area | Access Method | Accessibility Status | Notes |
| --- | --- | --- | --- |
| Profile `<title>`, `og:title`, `og:url`, `og:image`, `og:description`, `<meta name="description">`, SSR route config | Unauthenticated HTTP `GET` (`User-Agent: Mozilla/5.0`) | **VERIFIED — Accessible** | Returned HTTP 200 (`738,521` bytes) with profile display name, handle, canonical URL, 150×150 avatar CDN URL, profile ID `57674886098`, bio text, and follower/post summary counters |
| Posts, carousels, reels, and story highlights (`257` posts indicated in meta summary) | Unauthenticated HTTP `GET` | **SOURCE INACCESSIBLE — NOT VERIFIED** | Instagram restricts timeline posts, reels, highlights, and full media payloads behind authentication (`Log In` / `Sign Up`) |
| Captions, product names, dimensions, materials, prices, shipping details | Unauthenticated HTTP `GET` | **SOURCE INACCESSIBLE — NOT VERIFIED** | Not exposed in unauthenticated HTML response |
| Customer comments, reviews, and tagged posts | Unauthenticated HTTP `GET` | **SOURCE INACCESSIBLE — NOT VERIFIED** | Behind authentication wall |
| Business address, phone/WhatsApp number, email, business hours, external links/Linktree | Unauthenticated HTTP `GET` | **UNAVAILABLE / NOT VERIFIED** | Not displayed in the public Instagram bio metadata |
| Third-party search listings (`indiamart.com`, `exportersindia.com`, `blogspot.com` for "Moon Light Star Marble Hub" in Makrana, Rajasthan) | `search_web` | **INFERRED — Requires Client Confirmation** | Third-party directories list a similarly named Makrana business and phone `+91 80055 22523`, but no verified link on `@moonlightstarmarblehub` confirms identity/ownership; excluded from published site facts |

---

## 4. Client-Provided Exports & Assets Needed

To move from verified structural build to 100% content-complete production launch, the client must provide:
1. Official Instagram data export (JSON/ZIP) or Graph API / authorized Media Manager export covering posts, carousels, reels, highlights, and captions.
2. Original uncompressed product photography, workshop/process photography, and clean videos (without copyrighted third-party reel audio).
3. High-resolution brand logo (`SVG` / transparent `PNG`).
4. Confirmed public contact details (telephone, WhatsApp number, email, showroom/workshop address, operating hours).
5. Explicit confirmation of promotional claims from the Instagram bio (custom 3D design workflow, worldwide shipping terms, "2500+ Dream Temples Built" project count).
6. Approved customer testimonials with explicit written consent and attribution format.
7. Configured enquiry delivery credentials (`SMTP_*`, `RESEND_API_KEY`, or `ENQUIRY_WEBHOOK_URL`).
