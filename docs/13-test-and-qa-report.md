# Deliverable 13: Route-by-Route and Feature-by-Feature Test Report

**Verification Command Run After Final Code Edit:** `cd /workspace/moonlight-marble && npm run typecheck && npm run lint && npm run build && npm run verify`  
**Duration:** `2m22s` · **Exit Status:** `0` (`Summary: 24/24 checks passed.`)

---

## 1. Static Build, Typecheck & Lint Gates

| Gate | Command | Result Observed | Details |
| --- | --- | --- | --- |
| **TypeScript** | `tsc --noEmit` | **PASS (`0` errors)** | Verified all Next.js App Router pages, components, data configs, and Zod/Nodemailer backend types |
| **ESLint** | `eslint .` | **PASS (`0` errors)** | `21` advisory `@next/next/no-img-element` warnings (intentional use of sized `<img>` with `loading="lazy"` for vector SVGs in `public/media/`) |
| **Production Build** | `next build` (`Next.js 16.5.3 Turbopack`) | **PASS (`0` errors)** | Compiled in `14.1s`, TS check `20.6s`, static pages `17/17` (`○`) plus dynamic routes `ƒ /api/enquiries`, `ƒ /robots.txt`, `ƒ /sitemap.xml` |

---

## 2. Automated Runtime & Integration Checks (`scripts/verify-site.mjs`, `24/24 Passed`)

### Static Source & Asset Integrity
- `[PASS]` **Static source scan:** Scanned `45` source files (`.ts`, `.tsx`, `.css`) under `src/` — zero leaks of reference branding (`tilakstonearts`, `Tilak Stone Arts`, `9319374633`, `myshopify`) or unverified third-party directory values (`80055 22523`, `79493 36496`, `indiamart`, `exportersindia`, `Makrana`).
- `[PASS]` **Local SVG media integrity:** Verified all `11` SVG files under `public/media/` contain valid `<svg`, `viewBox=`, and closing `</svg>`.

### Live Route, Metadata & Anti-CLS Verification (`next start` on `127.0.0.1:3198`)
Every route was queried over live HTTP and checked for HTTP `200`, non-empty `<title>`, `<link rel="canonical">`, `<h1...>`, `<main id="main-content">`, zero leaked tokens, and explicit `width`/`height` attributes on every `<img>`:

- `[PASS]` `/` — HTTP `200` | H1 + canonical + `30` sized `<img>` tags
- `[PASS]` `/marble-temples` — HTTP `200` | H1 + canonical + `12` sized `<img>` tags
- `[PASS]` `/pooja-rooms` — HTTP `200` | H1 + canonical + `10` sized `<img>` tags
- `[PASS]` `/how-it-works` — HTTP `200` | H1 + canonical + `5` sized `<img>` tags
- `[PASS]` `/international` — HTTP `200` | H1 + canonical + `5` sized `<img>` tags
- `[PASS]` `/for-designers` — HTTP `200` | H1 + canonical + `8` sized `<img>` tags
- `[PASS]` `/custom-sanctuaries` — HTTP `200` | H1 + canonical + `14` sized `<img>` tags
- `[PASS]` `/about` — HTTP `200` | H1 + canonical + `9` sized `<img>` tags
- `[PASS]` `/faq` — HTTP `200` | H1 + canonical + `5` sized `<img>` tags
- `[PASS]` `/contact` — HTTP `200` | H1 + canonical + `5` sized `<img>` tags
- `[PASS]` `/testimonials` — HTTP `200` | H1 + canonical + `5` sized `<img>` tags
- `[PASS]` `/privacy-policy` — HTTP `200` | H1 + canonical + `3` sized `<img>` tags
- `[PASS]` `/terms-and-conditions` — HTTP `200` | H1 + canonical + `3` sized `<img>` tags
- `[PASS]` **Custom 404 page** (`/non-existent-temple-page-check`) — HTTP `404` (`Sanctuary Page Not Found`)
- `[PASS]` **Structured data compliance:** `/` includes `Organization` + `WebSite`; `/marble-temples` includes `BreadcrumbList`; zero `AggregateRating` or `FAQPage` schemas emitted.
- `[PASS]` **Unconfirmed contact gating:** Confirmed zero `tel:` or `wa.me/` links emitted on `/` and `/contact` when `NEXT_PUBLIC_CONFIRMED_*` variables are blank.
- `[PASS]` `/robots.txt` — HTTP `200`, dynamically emits `Sitemap: http://127.0.0.1:3198/sitemap.xml`.
- `[PASS]` `/sitemap.xml` — HTTP `200`, lists all `13` public routes under runtime `SITE_URL`.

### Enquiry API (`POST /api/enquiries`) Functional Verification
- `[PASS]` **Input validation rejection:** Invalid short fields returned HTTP `422` (`code: "VALIDATION_ERROR"`).
- `[PASS]` **Honeypot spam rejection:** Populated `website` honeypot returned HTTP `400` (`code: "SPAM_REJECTED"`).
- `[PASS]` **Fail-closed unconfigured behavior:** Valid submission with unset `RESEND_API_KEY`, `SMTP_*`, and `ENQUIRY_WEBHOOK_URL` returned HTTP `503` (`code: "DELIVERY_UNCONFIGURED"`) — **no simulated success**.
- `[PASS]` **Live webhook delivery (`127.0.0.1:3199` -> ephemeral local HTTP listener):** Valid international interior-designer enquiry returned HTTP `200` (`transport: "webhook"`, `referenceId: "wh_..."`), and the receiving HTTP server verified `X-Enquiry-Secret`, `event: "consultation_enquiry"`, `fullName`, and `preferredConfiguration`.

---

## 3. Feature & Coverage Boundaries (Explicit Disclosures)

- **Untested via real external credentials:** Live Resend (`RESEND_API_KEY`) and live SMTP (`SMTP_HOST`) third-party deliveries were verified statically via TypeScript compilation (`nodemailer` / `fetch`) and require real client credentials during deployment testing; live webhook end-to-end delivery was verified against a real local HTTP server.
- **Unexecuted via interactive headless browser:** Interactive DOM click/drag events (`BeforeAfterCompare` slider pointer drag, `WorkshopShowcase` modal keyboard navigation, `SiteHeader` hover/drawer scroll lock) were reviewed in source (`src/components/...`) rather than driven inside Chromium (unavailable in environment; see Deliverable 14).
