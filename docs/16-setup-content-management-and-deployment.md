# Deliverable 16: Setup, Content Management, and Deployment Instructions

## 1. Local Setup & Verification

```bash
cd /workspace/moonlight-marble
cp .env.example .env.local
npm install
npm run typecheck
npm run lint
npm run build
npm run verify
npm run start
```

- Default development URL: `http://localhost:3000`
- Production build output: `.next/` (Next.js App Router)

---

## 2. Environment Variables (`.env.local`)

Configure only client-confirmed values and a real form delivery transport before deploying:

### Brand & Canonical URL
- `NEXT_PUBLIC_SITE_URL` — Final production domain set before `next build` (e.g., `https://moonlightstarmarblehub.example`), used for `<link rel="canonical">`, OpenGraph, and JSON-LD URLs.
- `SITE_URL` — Runtime override read dynamically by `sitemap.ts` and `robots.ts` at request time.

### Client-Confirmed Contact Details (Optional until Client Approval)
Leaving these blank safely hides unconfirmed telephone/WhatsApp/email/address blocks on the site rather than displaying guesses:
- `NEXT_PUBLIC_CONFIRMED_PHONE` — E.164 format (e.g., `+91...`)
- `NEXT_PUBLIC_CONFIRMED_WHATSAPP` — E.164 digits (`91...` or `+91...`) enabling deep links (`https://wa.me/...`) containing the product name & current page URL
- `NEXT_PUBLIC_CONFIRMED_EMAIL` — Confirmed public business email
- `NEXT_PUBLIC_CONFIRMED_ADDRESS` — Confirmed workshop / showroom street address

### Real Enquiry Delivery Transports (`POST /api/enquiries`)
The API checks providers in order (**Resend API -> Nodemailer SMTP -> Webhook**). If none is configured, it fails closed with HTTP `503 DELIVERY_UNCONFIGURED` and never simulates a fake success:
1. **Resend API:** `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`
2. **SMTP:** `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`
3. **JSON Webhook (CRM / Slack / Automation):** `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_SECRET` (sent via `X-Enquiry-Secret` header)

---

## 3. Content Management Workflow (`src/data/`)

All editable business facts, catalog items, navigation, testimonials, and editorial sections live in typed data modules:

| Task | File to Edit | Notes |
| --- | --- | --- |
| Update studio contacts, Instagram handle, or site URL | `src/data/brand.ts` + `.env.local` | Keep unconfirmed fields falsy until client approval |
| Add client-supplied temple products & photography | `src/data/catalog.ts` + `public/media/` | Store optimized local AVIF/WebP/SVG files in `public/media/`; set `mediaStatus: "CLIENT-CONFIRMED"` and `specsConfirmed: true` per item |
| Publish approved customer reviews | `src/data/testimonials.ts` | Add items to `approvedTestimonials` **only** with customer consent and attribution approval |
| Update navigation & footer links | `src/data/navigation.ts` | Controls both desktop mega-menu panels and mobile accordion drawer |
| Update 5-step process, crafting stages, FAQs, guides | `src/data/content.ts` | Typed arrays backing `FiveStepProcessSheet`, `ProductionStageSwitcher`, and `FaqAccordion` |

---

## 4. Deployment Guidance

1. Populate `NEXT_PUBLIC_SITE_URL` and at least one real enquiry transport (`RESEND_API_KEY` + `ENQUIRY_TO_EMAIL`, SMTP, or `ENQUIRY_WEBHOOK_URL`) in your hosting provider environment (Vercel, Node/Docker, or managed cloud).
2. Confirm all missing items in `docs/11-missing-information-and-client-approval-checklist.md`.
3. Replace architectural vector illustrations (`public/media/*.svg`) with client-supplied original uncompressed product photos (converted locally to AVIF/WebP with explicit dimensions).
4. Run `npm run typecheck && npm run lint && npm run build && npm run verify` before promoting to production.
