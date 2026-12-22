# Deliverable 5: Interaction and Responsive-Behavior Matrix

Viewports specified: `1440px` (wide desktop), `1024px` (small laptop/tablet landscape), `768px` (tablet portrait), `390px` (modern mobile), `360px` (compact mobile).  
*Note on verification method:* Computed CSS breakpoints (`@media` rules) were extracted from `tilakstonearts.com` stylesheets (`OBSERVED`); visual rendering in a live browser could not be run in this container (`UNAVAILABLE`) and will be verified structurally via CSS audit and automated viewport overflow tests in our build harness.

---

## 1. Interaction Matrix

| Feature / Pattern | Reference Behavior (`OBSERVED`) | Moonlight Star Marble Hub Implementation (`PROPOSED`) |
| --- | --- | --- |
| **Desktop Mega-Menu** | Hover reveals full-width white dropdown with 2-col links + 10-col visual cards (`scaleX` underline) | Hover **and** keyboard focus/click toggle (`aria-expanded`), Escape closes, `200ms ease-out` transition |
| **Mobile Drawer Navigation** | Offcanvas slide-over (`<992px`) with accordion category toggles | Native accessible drawer (`<992px`) with body scroll-lock (`overscroll-behavior: contain`), Escape close, accordion sub-links |
| **Sticky Right Utility Rail** | Fixed right-edge vertical pills (`Shop`, `Contact Us`, mobile `Call`, dismissible `Talk to an Expert`) | Fixed right-edge vertical pills (`Collections`, `Enquire Now`, mobile `Instagram` / `Enquire` dismissible pill); `Call` shown only when client confirms phone number |
| **5-Step Process Sheet** | Desktop full table; mobile interactive accordion (`aria-expanded`) | Desktop 4-col grid; mobile/tablet accordion with smooth height/visibility toggle & keyboard buttons |
| **Collection Detail Drawer** | Clicking `Understand Pricing` / card opens offcanvas spec drawer | Opens accessible modal/drawer showing bespoke sizing, design workflow steps, and direct pre-filled enquiry CTA |
| **Workshop / Media Lightbox** | Native `<dialog>` modal with `1 / 3` counter, prev/next/close | Accessible lightbox dialog with Escape/Backdrop close, prev/next buttons, ArrowLeft/ArrowRight support |
| **4-Stage Production Switcher** | Clicking stage or arrows updates active photo, text panel, progress bar width, and `1 / 4` count | Exact state sync with keyboard arrow support & reduced-motion instant swap |
| **Portfolio / Location Tabs** | Category pills filter cards dynamically (`Active` solid black fill) | URL-synced filter state (`?category=`) + accessible `role="tablist"` / `aria-pressed` |
| **Before & After Slider** | `role="slider"` with `clip-path` split and draggable `56×56` handle | Pointer drag + touch + `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard step control |
| **Multi-Step Consultation Form** | Domestic/International toggle, `1/2` circular progress ring, MUI fields, validation | 2-step form (Step 1: Region, Name, Contact, City/Postal; Step 2: Role, Space Size, Temple Style, Notes), Zod client+server validation, real `POST /api/enquiries` delivery (returns honest 503 if email/webhook is unconfigured—never simulates fake success) |

---

## 2. Responsive Breakpoint Matrix

| Breakpoint | Grid & Container Rules | Header & Rail Behavior | Card & Form Behavior |
| --- | --- | --- | --- |
| **`1440px`** | `max-width: 1200px` centered sections; split sections `padding: 0 5rem`; footer `padding: 0 8rem` | Full centered nav (`gap: 30px`) + mega-menu cards (`280px` tall) | 4-col budget grid (`550px` or `400px` cards); 3-col project cards; 2-col studio grid; 50/50 split enquiry form |
| **`1024px`** | Compact desktop spacing (`padding: 0 2rem`); `210px` mega-menu cards | Compact horizontal nav (`gap: 5–10px`, `13px–14px` text) | 4-col budget grid (`270px` cards); 5-step sheet switches cleanly to desktop table at `>=1024px` |
| **`768px`** | Tablet stacked grids; full-width containers with `16px–24px` gutters | Mobile header (`Contact Us` + logo + hamburger); drawer replaces mega-menu | Budget & portfolio cards switch to horizontal scroll-snap (`min-width: 280px`–`86vw`); enquiry form image hidden, full-width form card |
| **`390px` & `360px`** | Single-column flow, `overflow-x: clip` preventing any page-level horizontal scroll | Mobile sticky utility rail (`top: 140px`, `top: 236px`); compact `12px` vertical rail labels | Single-column stacks + horizontal snap carousels; `min-height: 44px` tap targets; bottom-sheet mobile modal spacing with `env(safe-area-inset-bottom)` |
