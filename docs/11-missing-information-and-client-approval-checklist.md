# Deliverable 11: Missing-Information and Client-Approval Checklist

This checklist tracks every gap caused by Instagram's unauthenticated access restriction and missing client source files. **None of the unconfirmed items below are published as facts on the live website.**

---

## 1. Business Identity & Contact Information (Requires Client Confirmation)

- [ ] **Legal Business Name & Registration:** Confirm legal entity name (e.g., Proprietor / LLP / Pvt. Ltd.) for Terms & Privacy Policy pages.
- [ ] **Official Telephone Number:** Confirm whether `+91 80055 22523` / `+91 79493 36496` (observed on unverified third-party directories for "Moon Light Star Marble Hub") belong to this business and should be published with `tel:` links.
- [ ] **Official WhatsApp Number & Prefilled Message Consent:** Confirm dedicated WhatsApp Business number (`wa.me/...`) for product-specific prefilled inquiries.
- [ ] **Official Business Email Address:** Supply primary enquiry email address (e.g., `hello@...` or `info@...`) for public display and form delivery.
- [ ] **Physical Showroom / Workshop Address & Hours:** Confirm exact street address (e.g., whether located in Makrana, Rajasthan as suggested by unverified directory listings), Google Maps URL, and visitor timings.
- [ ] **Bio Promotional Claims Confirmation:**
  - [ ] Confirm exact scope and terms of **"Custom-3D design"** (fees, revision count, turnaround).
  - [ ] Confirm **"Worldwide Shipping"** eligible countries, crating standards, and international installation guidance.
  - [ ] Confirm or revise **"2500+ Dream Temples Built"** (provide verifiable record before enabling numerical counters).

---

## 2. Product Catalog & Media Assets (Requires Client Export / Originals)

- [ ] **Instagram Data Export or Authorized Access:** Export full archive of the 257 posts/reels/highlights from `@moonlightstarmarblehub` so individual products, captions, and dates can be verified.
- [ ] **Approved Product List (`src/data/catalog.ts`):** For each temple/product, confirm:
  - Product Name & Category
  - Exact Stone / Marble Grade (only state specific origin like Makrana/Vietnam if confirmed)
  - Dimensions (Width × Depth × Height) & Finish details
  - Indicative Pricing or "Request Custom Quote" status
  - Estimated Crafting & Dispatch Lead Time
- [ ] **High-Resolution Logo & Original Media:**
  - [ ] Master Brand Logo (`SVG` or high-res transparent `PNG`)
  - [ ] Hero Video (`.mp4` / `.webm`, **no copyrighted audio**) or high-resolution hero photography
  - [ ] Uncompressed Product Gallery Photos & Before/After Installation Pairs
  - [ ] Workshop / Craftsmanship Photography (for the Workshop & 4-Stage Process sections)

---

## 3. Reviews, Press & Backend Delivery (Requires Client Setup)

- [ ] **Customer Testimonials (`src/data/testimonials.ts`):** Provide written client consent, exact quote, product purchased, and attribution name before activating testimonials or Review schema.
- [ ] **Enquiry Email / CRM Delivery Credentials:** Configure `.env.local` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO_EMAIL` or `RESEND_API_KEY` or `ENQUIRY_WEBHOOK_URL`) so `POST /api/enquiries` dispatches live enquiries instead of returning HTTP `503`.
- [ ] **Production Domain & Analytics:** Confirm canonical production domain (`NEXT_PUBLIC_SITE_URL`) for `robots.txt`, `sitemap.xml`, canonical tags, and Open Graph metadata.
