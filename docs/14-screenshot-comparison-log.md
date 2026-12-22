# Deliverable 14: Side-by-Side Comparison & Responsive Verification Log

## 1. Visual Screenshot Status (`UNAVAILABLE`)

- **Browser availability:** No interactive browser engine (`chromium`, `chromium-browser`, `google-chrome`, `firefox`, `webkit`) or GUI shared libraries (`libnss3`, `libgbm1`, `libgtk-3`, `libasound2`, `libX11`) are installed in this container environment (`docs/01-source-access-and-restrictions-report.md`).
- **Scope notice:** Because headless Chromium is unavailable here, live pixel screenshots of `https://www.tilakstonearts.com/` and `http://localhost:3000` at `1440px`, `1024px`, `768px`, `390px`, and `360px` were **not generated**. Consequently, visual pixel-parity cannot be claimed and should be captured locally in a browser once client photos replace placeholder vector assets.

---

## 2. Structural & Responsive CSS Comparison (Verified in Source)

Every layout section and breakpoint was checked in `src/app/globals.css`, layout components, and section components against the CSS specification audited from `tilakstonearts.com` (`docs/03` & `docs/05`):

| Viewport / Element | Reference Spec (`OBSERVED`) | Implementation in Source (`VERIFIED`) | Status |
| --- | --- | --- | --- |
| **Root Overflow Protection (`360px` / `390px`)** | `overflow-x: clip` | `globals.css` sets `overflow-x: clip` on `html` and `body`; snap strips wrap horizontal carousels cleanly inside `.mm-snap-scroll` | Verified in CSS |
| **Header Navigation Collapse (`1024px` vs `768px`)** | Desktop centered logo + mega-menu `>= 1024px` (`lg:`); mobile Enquire + logo + drawer `< 1024px` | `SiteHeader.tsx` uses `lg:hidden` mobile top bar (`h-16`) and `hidden lg:flex` desktop mega-menu header; drawer locks `document.body.style.overflow` | Verified in code |
| **Collection Tiers (`1440px` / `768px` / `390px`)** | 4-col grid on desktop; horizontal snap cards on mobile (`78vw`–`300px`) | `CollectionTierGrid.tsx`: `flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-4` | Verified in code |
| **5-Step Ledger (`1024px` vs `768px`)** | Desktop multi-column sheet; mobile expandable accordion | `FiveStepProcessSheet.tsx`: `lg:grid lg:grid-cols-[48px_..._168px]` desktop table, collapsible `aria-expanded` accordion `< 1024px` | Verified in code |
| **Split Consultation Form (`1440px` vs `< 1024px`)** | 50/50 side architectural visual + sand `#fff2d9` form card; mobile image hidden or stacked cleanly | `ConsultationForm.tsx` adapts split `lg:grid-cols-12` into full-width mobile form card | Verified in code |
| **Anti-CLS Image Sizing** | Explicit `width` / `height` or aspect boxes on media containers | Verified by `scripts/verify-site.mjs` across all `13` rendered HTTP HTML pages (`100%` of `<img>` tags include explicit `width` and `height`) | Verified live via HTTP |

---

## 3. Recommended Local Browser Screenshot Command (Post-Deployment / Client Workstation)

On a machine with Chromium installed, run Playwright after replacing vector SVGs with client photos to capture side-by-side desktop (`1440x900`) and mobile (`390x844`) PNGs against the running production server (`npm run start`).
