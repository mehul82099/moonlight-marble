# Deliverable 3: Page-by-Page Reference Design Specification

All findings below are **OBSERVED** directly from `https://www.tilakstonearts.com/` HTML SSR/RSC payloads and compiled CSS chunks (`docs/raw/reference-css-extract.txt`), except dynamic client-fetched bodies marked **UNAVAILABLE**.

---

## 1. Global Shell (Shared Across All Templates)

1. **Top Navigation Header (`.TYyXPq_headertopnav`)**
   - **Desktop (`>=992px`):** Centered `50×50` brand logo above/aligned with a centered horizontal flex nav (`gap: 30px`, `1280-1380px`: `gap: 10px`, `993-1280px`: `gap: 5px`). Transparent over hero with white uppercase text (`0.92rem`, `letter-spacing: 0.08rem`, weight `500`), transitions on hover or scroll (`.TYyXPq_scrolldown`) to solid `#ffffff` background with `box-shadow: 0 2px 10px #0000000f` and `#000000` text. Animated centered gold underline (`linear-gradient(90deg, #b8860b, #d4af37)`, `height: 2px`, `scaleX(0 -> 1)`).
   - **Mega-Menu Dropdowns:** Full-width dropdown (`padding: 1.8rem 0`, `border-top: 1px solid #b8860b26`, `border-bottom: 2px solid #b8860b`) containing a 2-column left submenu link stack and 10-column right horizontal visual card strip (`280px` tall cards, `border-radius: 8px`, subtle lift + image zoom `1.04` on hover).
   - **Mobile (`<992px`):** Three-slot bar (`Contact Us` button left, centered `50px` logo, hamburger toggle right) opening a slide-over offcanvas drawer with accordion submenus and uppercase stacked rows (`border-bottom: 1px solid #ccc`).
2. **Right-Edge Sticky Vertical Utility Rail**
   - `.shop-sticky`: fixed `right: 0`, `top: 200px` (`140px` mobile), `#ffffff` card, `border-radius: 12px 0 0 12px`, vertical rotated label (`writing-mode: vertical-rl; transform: rotate(180deg)`).
   - `.contact-us-desktop`: desktop-only (`>=769px`), fixed `right: 0`, `top: 65%`, gold `#b8860b` card with white vertical text (`Contact Us`).
   - `.icons` / `.ZT_SfW_stickyContainer`: mobile-only (`<=768px`) call button (`top: max(465px, 76%)`) and dismissible "Talk to an Expert" vertical tab (`top: 236px`).
3. **Dark Editorial Footer (`.footer.custome`)**
   - Solid `#000000` background, `padding: 60px 0 22px`, desktop `container-fluid` padded `0 8rem`.
   - Top row (`col-auto` flex columns): Brand (`65×65` logo, address, phone, email), 4 link columns (`House of Tilak`, `Quick links`, `Legal`, `Need Help`), and social icon list (`Instagram`, `Facebook`, `X`, `LinkedIn`, `YouTube`).
   - Secondary rows: Locations matrix (India cities | Global cities separated by `|`) and Interests strip.
   - Copyright bar (`border-top: 1px solid #fff; padding-top: 20px`) followed by long-form editorial SEO headings/paragraphs (`#ccc`).

---

## 2. Homepage (`/` — `T-HOME`) Section Order (Top to Bottom)

| # | Section | Background | Grid / Layout | Key Components |
| --- | --- | --- | --- | --- |
| 1 | **Hero Banner** | Full-bleed `100vh` video/media + dark gradient scrim (`#000000d9` to transparent) | Centered overlay (`top: 50%; left: 50%`) | Eyebrow (`1.1rem`) + `<h1>` (`1.75rem`, `letter-spacing: 0.25rem`, line-height `2.75rem`) |
| 2 | **5-Step Process Sheet (`#tsa-five-steps`)** | Warm ivory `#fffbf0` | `max-width: 1200px`; white bordered rounded sheet (`border: 1px solid #e8dcc2; radius: 6px`) | Desktop 5-col grid (`48px 1.3fr 1fr 1.15fr 172px`); numbered circles (step 1 solid gold), expandable mobile accordions, payment pill badges, consultation + call CTA bar |
| 3 | **Budget-Tiered Collection Grid 1** | `#ffffff` (`border-top: 1px solid #e0e0e0`) | Desktop 4-col (`col-md-3`); mobile horizontal scroll row (`min-width: 280px`) | `550px` (`400px` laptop, `280px` mobile) full-bleed cards, top-left `#b08c47` price pill, bottom dark gradient title, `Understand Pricing` CTA |
| 4 | **Workshop Showcase (`#tsa-factory`)** | `#ffffff` | `max-width: 1200px` | Lead `4:3` zoomable photo + 4-fact metric row (left `2px solid #b8860b` accent) + 2-col `4:5` workshop tiles + native `<dialog>` lightbox + `#fffbf0` consultation CTA card |
| 5 | **4-Stage Production Switcher (`#tsa-production`)** | `#ffffff` / light | Split stage media (`640px`) + numbered accordion/switcher | Progress indicator bar + `1 / 4` counter + prev/next arrows + trust proof bar |
| 6 | **Budget-Tiered Collection Grid 2** | `#ffffff` | 4-col width/size cards (3ft, 4ft, 5ft, 6ft+) | Same card anatomy as Grid 1 (`Starting at...`, width label, `Understand Pricing`) |
| 7 | **Virtual Tour / Digital Studio** | `#fffbf0` (`padding: 60px 5rem`) | 5-col copy + checklist + dark `#181818` button / 7-col `530px` visual | Split narrative + CTA |
| 8 | **Project Metrics Banner** | Dark image overlay (`height: 400px`) | Centered heading + 3-col stat grid | Counter showcase |
| 9 | **Our Clients Carousel** | `#ffffff` | Full-width horizontal Swiper track | Client logos/names (client-fetched) |
| 10 | **Explore Our Projects** | `#ffffff` (`padding: 60px 10rem`) | Category filter tabs + 3-col card grid | Rounded `12px` cards (`250px` image, uppercase title, category tag, dual outline/solid action buttons) + `Explore all Projects` button |
| 11 | **Happy Families / Testimonials** | `#fffbf0` | Centered heading + Swiper card track | Testimonial cards (client-fetched) |
| 12 | **Before & After Comparison** | `#ffffff` | 4-col narrative (`padding-left: 14%`) + 8-col `550px` slider | Interactive `role="slider"` clip-path handle (`56×56` frosted pill with `< >` arrows) |
| 13 | **Instagram Feed Strip** | `#ffffff` | Container wrapper | Embedded Instagram showcase (third-party Elfsight widget on ref) |
| 14 | **Experience Centres** | `#ffffff` | Filter tabs (`All` / City) + 2-col `max-width: 1040px` grid (mobile horizontal snap) | Rating badge + studio cards (`290px` image, gold category badge, address, hours row, full-width gold `Schedule Visit`, `Get Directions`, `Call`) |
| 15 | **Guides / Blog Preview** | `#fffbf0` | 3/4-col card row (mobile horizontal scroll) | `255px` cover image + clamped title/excerpt + underlined `Read more` + `View More` button |
| 16 | **Split Multi-Step Enquiry Form** | `#ffffff` outer / `#fff2d9` form panel | `padding: 0 5rem`; 6-col photo + 6-col interactive card | `Domestic`/`International` radio switch, `1/2` progress ring, trust checklist (`#f1e9d8` box), inputs, full-width gold submit CTA |
| 17 | **Articles & Featured In** | `#fffbf0` / `#ffffff` | Carousel + grayscale media logo strip (`height: 80px`) | Editorial cards & partner marks |

---

## 3. Secondary Page Template Specs

- **Collection Landings (`/marble-pooja-room-designs`, `/premium-marble-temple-for-home`):** Full-height hero + budget tier grid + workshop proof + 5-step process + customised solutions/dimensions guide + projects + experience centres + comparison table (`.aYHMiq_section`) + enquiry form.
- **Process & International (`/order-marble-temple-for-home`, `/marble-home-temple-international`, `/international-order-journey`):** Hero + circular 5-step arrow row (`.crV0ba_stapsection`, `130px` circles connected by arrows) + detailed stage alternating cards + order-type comparison table + sticky sidebar stage progress on international journey (`ED9KWW_*`).
- **Trade / Designers (`/home-temple-interior-designers`):** Program hero + value grid (`We Help With:`) + member perks + 4-step designer workflow + consultation form.
- **Specialty Architecture (`/communal-temple-design`, `/jain-temple`):** Specialty hero + traditional motifs / iconography cards (e.g., Astha Mangal, Sammed Shikhar, Murti Placement, Storage) + projects + experience centres + enquiry.
- **About & Locations & Utility (`/about/*`, `/locations`, `/stores`, `/faq`, `/contact-us`, `/blog`, legal routes):** Editorial hero banner (`60–75vh` or light `#f3f3f3` header band), structured cards/accordions/city pills, and clean legal prose layout.
