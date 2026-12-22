# Moonlight Star Marble Hub (`@moonlightstarmarblehub`)

Production Next.js App Router + TypeScript + Tailwind CSS website architecture, audit specifications, content mappings, and verification suite prepared for **Moonlight Star Marble Hub**.

> **Important Truthfulness & Client Readiness Note:** Unauthenticated Instagram access only exposed `@moonlightstarmarblehub` profile metadata (`Moonlight Star Marble Hub`, bio snippet, handle, and canonical URL). All `257` posts, product dimensions/materials/pricing, customer testimonials, and direct contact numbers remain unverified or awaiting client confirmation (`SOURCE INACCESSIBLE — NOT VERIFIED` / `CLIENT-CONFIRMED` pending). Unconfirmed stats, prices, reviews, and contact links stay hidden in production until supplied by the client.

## Included Deliverables

- **Next.js Application (`src/`):** `13` public routes (`/`, `/marble-temples`, `/pooja-rooms`, `/how-it-works`, `/international`, `/for-designers`, `/custom-sanctuaries`, `/about`, `/faq`, `/contact`, `/testimonials`, `/privacy-policy`, `/terms-and-conditions`), custom `404`/`error`/`loading` views, dynamic `/robots.txt` & `/sitemap.xml`, and `POST /api/enquiries` with Zod validation, honeypot protection, rate limiting, and fail-closed delivery until SMTP/Resend/Webhook credentials are configured.
- **Architectural Placeholder Vector Media (`public/media/`):** `11` locally hosted bespoke SVGs (to be replaced with original client-supplied assets before launch).
- **Documentation & QA (`docs/`):** Complete source-access report, reference audit, design tokens, interaction matrix, Instagram business sheet, media/review logs, checklist, SEO matrix, QA report, deviation log, deployment guide (`16-setup-content-management-and-deployment.md`), and Harness² `SOP.md` / `REGRESSION.md`.
- **Verification Gate (`scripts/verify-site.mjs`):** Automated verification covering leak scanning, SVG integrity, HTTP route rendering, metadata, schema compliance, unconfirmed contact suppression, validation (`422`), honeypot (`400`), fail-closed `503`, and loopback webhook delivery (`200`).

## Local Setup & Verification

```bash
cp .env.example .env.local
npm install
npm run typecheck
npm run lint
npm run build
npm run verify
npm run start
```

See [docs/16-setup-content-management-and-deployment.md](docs/16-setup-content-management-and-deployment.md) for environment variables and [docs/11-missing-information-and-client-approval-checklist.md](docs/11-missing-information-and-client-approval-checklist.md) for items requiring client confirmation prior to live launch.

## Live deployment (GitHub Pages)

The site is served statically from GitHub Pages:

**https://mehul82099.github.io/moonlight-marble/**

`.github/workflows/pages.yml` builds a static export on every push to `main` and publishes it. It is not served from, hosted on, or connected to any other product or domain.

```bash
# reproduce the Pages build locally
NEXT_STATIC_EXPORT=1 \
NEXT_BASE_PATH=/moonlight-marble \
SITE_URL=https://mehul82099.github.io/moonlight-marble \
NEXT_PUBLIC_SITE_URL=https://mehul82099.github.io/moonlight-marble \
npm run build     # writes ./out
```

Notes:

- `output: "export"` needs the `NEXT_BASE_PATH` base path, because a Pages project site lives under `/<repo>`. Every hand-written `/media/...` path goes through `src/lib/asset.ts`, which applies that prefix idempotently.
- **The consultation form has no server on Pages.** It hands the completed enquiry to WhatsApp (`wa.me`, every field prefilled) so the visitor sends it themselves and nothing is dropped. To deliver enquiries by email instead, set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` to a form relay (Formspree, Web3Forms, FormSubmit, Basin) at build time; the component POSTs the JSON payload there.
- The previous server-side delivery path (Gmail SMTP / Resend / webhook, Zod validation, rate limiting) is kept at `server/enquiries-route.ts` and `src/lib/enquiry-delivery.ts` for any future server deployment. It is not part of the Pages build.
- `Dockerfile` is unused by the Pages deployment.
