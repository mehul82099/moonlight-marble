# Deliverable 7: Instagram Product & Content Inventory and Crosswalk

**Profile Evaluated:** `https://www.instagram.com/moonlightstarmarblehub/`  
**Indicated Total Posts:** `257` (from `og:description`, not inspectable without authentication).

---

## 1. Content Inventory Status

| Content Type | Count Indicated | Accessible Without Login | Status |
| --- | --- | --- | --- |
| Feed Posts & Carousels | `257` total posts (combined count in `og:description`) | `0` payloads returned without authentication | **SOURCE INACCESSIBLE — NOT VERIFIED** |
| Reels & Videos | Unknown | `0` | **SOURCE INACCESSIBLE — NOT VERIFIED** |
| Story Highlights | Unknown (`enable_highlights_query: true` in SSR route props, data requires authenticated GraphQL) | `0` | **SOURCE INACCESSIBLE — NOT VERIFIED** |
| Product Captions, Prices, Stone Grades, Dimensions | Unknown | `0` | **SOURCE INACCESSIBLE — NOT VERIFIED** |

*Per truthfulness rules: no product titles, dimensions, stone types, prices, stock statuses, or specific post dates have been fabricated or inferred from third-party directory snippets.*

---

## 2. Content Crosswalk (Verified Bio Categories -> Proposed Website Architecture)

Only the broad service themes explicitly stated in `@moonlightstarmarblehub`'s public profile bio (`Luxury Marble Temples`, `Custom-3D design`, `Worldwide Shipping`, `Start your journey today [DM]`) are mapped as **proposed editorial structure** awaiting client-supplied product records and photography:

| Instagram Source | Proposed Website Page | Product / Category Slot | Media to Use | Caption / Content to Adapt | Missing Details | Approval Required |
| --- | --- | --- | --- | --- | --- | --- |
| Profile Bio: `✨Luxury Marble Temples` | `/`, `/marble-temples`, `/pooja-rooms` | Custom Home Marble Temples & Pooja Rooms *(structural categories awaiting client SKUs)* | Proposed bespoke architectural vector artwork (`public/media/`) until client supplies high-res photography | Rewrite around bespoke marble temple craftsmanship without fabricating stone grades, prices, or dimensions | Individual temple models, stone varieties (e.g., Makrana/Vietnam if used), dimensions, finishing options, pricing | **Yes — Client catalog export & original photos** |
| Profile Bio: `🛕Custom-3D design` | `/how-it-works`, `/custom-sanctuaries`, `/for-designers` | Custom 3D Temple Design Consultation | Proposed architectural wireframe/process diagrams (`public/media/`) | Structured consultation-to-crafting workflow (discovery -> 3D design -> crafting -> approval -> dispatch) | Exact design fee structure, turnaround timelines, revision policy, payment milestones | **Yes — Client workflow & commercial terms** |
| Profile Bio: `🛫Worldwide Shipping` | `/international` | Domestic & International Enquiry Flow | Proposed global logistics illustration (`public/media/international-crate.svg`) | International enquiry capability overview (omitting unconfirmed country lists, transit days, or customs guarantees) | Supported shipping regions, crating standards, duties/installation support | **Yes — Client shipping policy** |
| Profile Bio: `👉Start your journey today [DM]` | `/contact`, `/#enquire` | Direct Consultation & Instagram DM CTA | Consultation UI + `https://www.instagram.com/moonlightstarmarblehub/` | Real enquiry form (`POST /api/enquiries`) + direct Instagram DM link (`https://www.instagram.com/moonlightstarmarblehub/`) | Official email, phone, WhatsApp number, showroom address, business hours | **Yes — Client contact confirmation & SMTP/CRM config** |
| Individual Posts / Reels (`257` inaccessible) | `/marble-temples`, `/pooja-rooms`, `/custom-sanctuaries` *(future product detail pages)* | **UNAVAILABLE (`SOURCE INACCESSIBLE — NOT VERIFIED`)** | None published from Instagram | Cannot adapt captions that were not accessed | Full Instagram export JSON/ZIP or Media Manager export | **Yes — Mandatory before publishing live products** |
