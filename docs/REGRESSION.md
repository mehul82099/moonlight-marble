# Harness² Regression Checklist

Automated verification implemented in `scripts/verify-site.mjs` (`npm run verify`) enforces the following invariants after every production build:

1. **Zero Reference or Unverified Data Leaks (`src/` + live HTML):**
   - Rejects any occurrence of audited reference identifiers (`tilakstonearts`, `Tilak Stone Arts`, `9319374633`, `myshopify`) or unverified third-party directory details (`80055 22523`, `79493 36496`, `indiamart`, `exportersindia`, `Makrana`) inside source files and rendered HTML.
2. **Media & Anti-CLS Integrity:**
   - Confirms all SVG assets in `public/media/` exist with valid `viewBox` markup and verifies every `<img>` in rendered HTML specifies explicit `width` and `height` attributes.
3. **Full Route Coverage & SEO:**
   - Boots the production Next.js server and asserts `HTTP 200`, non-empty `<title>`, `<link rel="canonical">`, single `<main id="main-content">`, and `<h1...>` across all 13 public routes, plus HTTP `404` custom recovery page, `/robots.txt`, and `/sitemap.xml` completeness.
4. **Honest Form Validation & Delivery Gates (`POST /api/enquiries`):**
   - `422 VALIDATION_ERROR` on invalid fields
   - `400 SPAM_REJECTED` when the hidden honeypot field is populated
   - `503 DELIVERY_UNCONFIGURED` when no transport environment variable is present (never simulates fake success)
   - `200` with verified JSON payload and `X-Enquiry-Secret` header against an isolated loopback webhook listener when `ENQUIRY_WEBHOOK_URL` is configured.
