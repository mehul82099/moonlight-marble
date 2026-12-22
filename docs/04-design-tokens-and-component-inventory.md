# Deliverable 4: Design Tokens and Reusable Component Inventory

Extracted directly from the reference stylesheets (`docs/raw/reference-css-extract.txt`), normalized for accessible contrast (`>= 4.5:1`) and re-implemented cleanly in Tailwind CSS v4 + CSS variables without copying proprietary source code.

---

## 1. Design Token System

### Color Palette
| Token | Reference Value | Production Website Value | Role |
| --- | --- | --- | --- |
| `--color-gold` | `#b8860b` | `#b8860b` | Brand gold borders, badges, underline gradients, icons |
| `--color-gold-accessible` | `#9e7308` / `#8c6708` | `#8f6505` | Gold button fill / gold text on light ivory (`>= 4.5:1` contrast with white/ivory) |
| `--color-gold-hover` | `#9e7308` | `#775304` | Gold CTA hover state |
| `--color-gold-soft` | `#b08c47` / `#fbf7ee` | `#b08c47` / `#fbf7ee` | Secondary muted gold highlights & pale warm tint |
| `--color-ivory` | `#fffbf0` | `#fffbf0` | Alternating editorial band surface |
| `--color-sand` | `#fff2d9` / `#f1e9d8` | `#fff2d9` / `#f1e9d8` | Consultation form container & trust-list surface |
| `--color-border-warm` | `#e8dcc2` / `#e0d6c2` | `#e8dcc2` | Hairline borders on cards, step sheets, comparison tables |
| `--color-ink` | `#1a1714` / `#181818` | `#1a1714` | Primary headings & secondary dark CTA background |
| `--color-body` | `#4a443c` / `#4a4a4a` | `#4a443c` | Body prose (`#4a443c` on `#fffbf0` gives ~9.1:1 contrast) |
| `--color-footer-bg` | `#000000` | `#0a0908` / `#000000` | Deep architectural gallery black footer |
| `--color-footer-muted` | `#cccccc` | `#d4d0c8` | Footer secondary SEO text |

### Typography
- **Font Family:** `Jost` (`next/font/google`, weights `300`, `400`, `500`, `600`, `700`) — open-source geometric sans matching the reference `Futura PT` geometric proportions without redistributing proprietary `.otf` font files.
- **Scale & Tracking:**
  - Hero `<h1>`: `clamp(1.5rem, 2.5vw, 2.35rem)`, weight `600`, `letter-spacing: 0.14em`, `line-height: 1.35`, `text-wrap: balance`.
  - Section `<h2>`: `clamp(1.4rem, 2.8vw, 2.1rem)`, weight `600`, `letter-spacing: 0.08em`, uppercase, `text-wrap: balance`.
  - Eyebrow: `0.85rem–1rem`, `letter-spacing: 0.16em`, uppercase.
  - Body copy: `1rem–1.0625rem` (`16px–17px`), `line-height: 1.65`, constrained to `max-width: 65ch` for readability.
  - Tabular figures (`font-variant-numeric: tabular-nums`) on step badges, dimensions, and counters.

### Radii, Elevation & Motion
- **Radii:** Buttons `6px` (`--btn-radius`), small pills `5px`, cards `8px–12px`, modal/drawer mobile bottom sheet `20px 20px 0 0`, circular steps/arrows `9999px`.
- **Shadows:** Subtle elevation `0 4px 16px rgba(0,0,0,0.06)`, gold hover glow `0 6px 18px rgba(184,134,11,0.28)`.
- **Easing & Press Feedback:** `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`; explicit transition properties (`transform, background-color, border-color, box-shadow, opacity`, never `transition: all`); `:active { transform: scale(0.97) }`; `@media (prefers-reduced-motion: reduce)` suppresses transforms/transitions cleanly.

---

## 2. Reusable Component Inventory

| Component | File Path (Planned) | Behavior & Accessibility |
| --- | --- | --- |
| `SiteHeader` | `src/components/layout/SiteHeader.tsx` | Sticky top nav, hover/focus mega-menu with visual cards, mobile slide-over drawer with focus management & Escape close |
| `StickyUtilityRail` | `src/components/layout/StickyUtilityRail.tsx` | Right-edge vertical tabs (`Instagram`, `Consultation`, mobile `Enquire`), rendered conditionally only for verified/configured channels |
| `SiteFooter` | `src/components/layout/SiteFooter.tsx` | Dark architectural footer with brand info, 4 nav columns, social icons, service-area tags, copyright, editorial summary |
| `HeroBanner` | `src/components/sections/HeroBanner.tsx` | Full-bleed `100vh` (or `68vh` inner pages) architectural marble showcase with dark scrim & clear primary CTA |
| `FiveStepProcessSheet` | `src/components/sections/FiveStepProcessSheet.tsx` | Desktop 5-col ledger + mobile accessible accordion with `aria-expanded` & `aria-controls` |
| `CollectionTierGrid` | `src/components/sections/CollectionTierGrid.tsx` | 4-col desktop / horizontal scroll-snap mobile category showcase with `Understand Specs` modal drawer |
| `WorkshopShowcase` | `src/components/sections/WorkshopShowcase.tsx` | Lead visual + studio tiles + keyboard-accessible `<dialog>` / lightbox with prev/next/close |
| `ProductionStageSwitcher` | `src/components/sections/ProductionStageSwitcher.tsx` | Interactive 4-stage craft & 3D design switcher with progress bar, `1 / 4` tabular counter, keyboard navigation |
| `ProjectPortfolioGrid` | `src/components/sections/ProjectPortfolioGrid.tsx` | Filterable category tabs (URL-synced `?category=`) + cards with `View Details` & `Enquire Similar` prefilled actions |
| `BeforeAfterCompare` | `src/components/sections/BeforeAfterCompare.tsx` | Accessible `role="slider"` (`aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow`) with pointer drag + keyboard Arrow keys |
| `TestimonialSection` | `src/components/sections/TestimonialSection.tsx` | Omitted from live home rendering when `approvedTestimonials.length === 0`; renders awaiting-approval empty state only on dedicated review component when inspected |
| `ConsultationForm` | `src/components/forms/ConsultationForm.tsx` | Multi-step (`1/2`, `2/2`) Domestic / International consultation form with real Zod validation, field-level errors, and real server API submission |
| `FaqAccordion` | `src/components/sections/FaqAccordion.tsx` | Category filter pills + `<button aria-expanded>` accordion panels |
| `ComparisonTable` | `src/components/sections/ComparisonTable.tsx` | Warm-bordered comparison matrix (`Custom Studio Craft` vs `Standard Ready Units`) |
