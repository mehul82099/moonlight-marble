# Standard Operating Procedure (Harness² Content & Verification Workflow)

This SOP solidifies the recurring workflow for updating verified content on the `Moonlight Star Marble Hub` website without breaking truthfulness guarantees, SEO compliance, or enquiry delivery.

## 1. Intake & Verification Gate
1. Collect original uncompressed client photos/videos, product names, exact marble specifications, pricing/lead-time notes, contact info, or written-consent customer testimonials.
2. Log every received item and source approval in `docs/07`, `docs/08`, `docs/09`, and `docs/11` with an explicit evidence label (`CLIENT-CONFIRMED` or `VERIFIED`). Never promote unverified Instagram scrapes or third-party directory results directly to production data files.

## 2. Media & Data Integration
1. Optimize client-supplied assets into `public/media/` (responsive WebP/AVIF derivatives for photos, muted/poster-backed MP4/WebM for approved videos) and confirm width/height aspect ratios.
2. Update `src/data/catalog.ts`, `src/data/testimonials.ts`, and `.env.local` (`NEXT_PUBLIC_CONFIRMED_*`). Ensure zero copyrighted reel audio or third-party tagged user photos enter `public/media/`.

## 3. Automated Regression Gate
Run all checks from `/workspace/moonlight-marble`:
```bash
npm run typecheck
npm run lint
npm run build
npm run verify
```
See `docs/REGRESSION.md` for exact invariants enforced by `scripts/verify-site.mjs`.
