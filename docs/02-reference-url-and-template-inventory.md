# Deliverable 2: Complete Reference URL and Template Inventory

**Reference Domain:** `https://www.tilakstonearts.com/`  
**Discovery Sources:** `robots.txt`, `sitemap.xml` (25 URLs), header mega-menus, footer links, sticky utility rail, and internal SSR/RSC href crawling (35 total unique internal routes verified with HTTP 200; raw JSON stored at `docs/raw/reference-routes.json`).

## 1. Template Taxonomy

| Template ID | Template Purpose | Reference Routes Observed |
| --- | --- | --- |
| `T-HOME` | Primary flagship landing page (18-band vertical story + enquiry) | `/` (also `/book-appointment` resolves to `/`) |
| `T-COLLECTION-POOJAROOM` | Bespoke pooja room category landing page | `/marble-pooja-room-designs` |
| `T-COLLECTION-TEMPLE` | Dream marble temple category landing page | `/premium-marble-temple-for-home` |
| `T-HOW-IT-WORKS` | 5-step process & order types walkthrough | `/order-marble-temple-for-home` |
| `T-INTERNATIONAL` | International shipping, process, and export timeline | `/marble-home-temple-international`, `/international-order-journey` |
| `T-DESIGNERS` | Trade / interior designer collaboration portal (`TSA Design Hub`) | `/home-temple-interior-designers` |
| `T-COMMUNAL` | Large communal temple architecture | `/communal-temple-design` |
| `T-JAIN` | Specialized Jain marble temple architecture | `/jain-temple` |
| `T-ABOUT` | Brand story, Experience Centre, Team, Artisans, Collaborations, Clients | `/about/us`, `/about/jaipur-experience-centre`, `/about/team`, `/about/artisans-of-tilak`, `/about/collaborations-of-tilak`, `/about/our-clients` |
| `T-CAREERS` | Company culture, benefits, open roles & application form | `/about/careers-at-tilak` |
| `T-LOCATIONS` | Domestic & international service locations + physical stores | `/locations`, `/stores`, `/locations/<city>` (`/locations/delhi`, `/mumbai`, `/ahmedabad`, `/chennai`, `/kolkata`, `/ranchi`) |
| `T-BLOG` | Guides & editorial blog listing | `/blog` |
| `T-FAQ` | Filterable FAQ accordion & question prompt | `/faq` |
| `T-TESTIMONIALS` | Dedicated customer testimonials page | `/testimonials` |
| `T-CONTACT` | Direct contact details & consultation form | `/contact-us` |
| `T-LEGAL` | Corporate & legal policies | `/privacy-policy` (alias `/PrivacyPolicy`), `/terms-and-conditions`, `/cookies-policy`, `/disclaimer`, `/corporate-policy` |

---

## 2. Discovered Internal URL Inventory (`35` Crawled Routes)

| # | Path | HTTP Status | Observed Title | Template | Verification |
| --- | --- | --- | --- | --- | --- |
| 1 | `/` | 200 | Best Marble Temple Manufacturer India - Marble Temple Online | `T-HOME` | VERIFIED |
| 2 | `/marble-pooja-room-designs` | 200 | Pooja Room Designs - Luxury House Pooja Room Designers | `T-COLLECTION-POOJAROOM` | VERIFIED |
| 3 | `/premium-marble-temple-for-home` | 200 | Premium Marble Temple for Home - Tilak Stone Arts | `T-COLLECTION-TEMPLE` | VERIFIED |
| 4 | `/order-marble-temple-for-home` | 200 | Order Marble Temple for Home – Elegant and Sacred Designs | `T-HOW-IT-WORKS` | VERIFIED |
| 5 | `/marble-home-temple-international` | 200 | Marble Home Temple International - Tilak Stone Arts | `T-INTERNATIONAL` | VERIFIED |
| 6 | `/international-order-journey` | 200 | TSA International Delivery Matrix | `T-INTERNATIONAL` | VERIFIED |
| 7 | `/home-temple-interior-designers` | 200 | Home Temple Designers - Transform Your Space | `T-DESIGNERS` | VERIFIED |
| 8 | `/communal-temple-design` | 200 | Communal Temple Designs - Tilak Stone Arts | `T-COMMUNAL` | VERIFIED |
| 9 | `/jain-temple` | 200 | Custom Marble Temple for Home - Jain Home Pooja Mandir | `T-JAIN` | VERIFIED |
| 10 | `/about/us` | 200 | Discover Tilak Stone Arts: Your Premier Pooja Room Destination | `T-ABOUT` | VERIFIED |
| 11 | `/about/jaipur-experience-centre` | 200 | Explore Stunning Pooja Room Designs at Tilak Stone Arts Center | `T-ABOUT` | VERIFIED |
| 12 | `/about/team` | 200 | Meet the Talented Team Behind Tilak Stone Arts' Pooja Room Creations | `T-ABOUT` | VERIFIED |
| 13 | `/about/artisans-of-tilak` | 200 | Artisans of Tilak: Exquisite Pooja Room Creations and Craftsmanship | `T-ABOUT` | VERIFIED |
| 14 | `/about/collaborations-of-tilak` | 200 | Collaborations at Tilak Stone Arts: Elevating Pooja Room Designs | `T-ABOUT` | VERIFIED |
| 15 | `/about/our-clients` | 200 | Discover Our Esteemed Clients at Tilak Stone Arts Pooja Rooms | `T-ABOUT` | VERIFIED |
| 16 | `/about/careers-at-tilak` | 200 | Join Our Team at Tilak Stone Arts - Careers in Pooja Room Design | `T-CAREERS` | VERIFIED |
| 17 | `/locations` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-LOCATIONS` | VERIFIED |
| 18 | `/stores` | 200 | Tilak Stone Arts: Premium Pooja Room Essentials and Decor | `T-LOCATIONS` | VERIFIED |
| 19 | `/locations/delhi` | 200 | Exclusive Marble Temples in Delhi - Tilak Stone Arts | `T-LOCATIONS` | VERIFIED |
| 20 | `/locations/mumbai` | 200 | Marble Temple Manufacturer Mumbai - Premium Marble Temples | `T-LOCATIONS` | VERIFIED |
| 21 | `/locations/ahmedabad` | 200 | Marble Mandir Manufacturer in Ahmedabad - Tilak Stone Arts | `T-LOCATIONS` | VERIFIED |
| 22 | `/locations/chennai` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-LOCATIONS` | VERIFIED |
| 23 | `/locations/kolkata` | 200 | Marble Temple Manufacturers in Kolkata - Tilak Stone Arts | `T-LOCATIONS` | VERIFIED |
| 24 | `/locations/ranchi` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-LOCATIONS` | VERIFIED |
| 25 | `/blog` | 200 | Blog Title *(observed placeholder metadata on ref)* | `T-BLOG` | VERIFIED |
| 26 | `/faq` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-FAQ` | VERIFIED |
| 27 | `/testimonials` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-TESTIMONIALS` | VERIFIED |
| 28 | `/contact-us` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-CONTACT` | VERIFIED |
| 29 | `/book-appointment` | 200 (canonical `/`) | Best Marble Temple Manufacturer India - Marble Temple Online | `T-HOME` | VERIFIED |
| 30 | `/privacy-policy` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-LEGAL` | VERIFIED |
| 31 | `/PrivacyPolicy` | 200 (canonical `/privacy-policy`) | Alias resolving to Privacy Policy | `T-LEGAL` | VERIFIED |
| 32 | `/terms-and-conditions` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-LEGAL` | VERIFIED |
| 33 | `/cookies-policy` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-LEGAL` | VERIFIED |
| 34 | `/disclaimer` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-LEGAL` | VERIFIED |
| 35 | `/corporate-policy` | 200 | Tilak Stone Arts - The Ultimate Pooja Room Destination | `T-LEGAL` | VERIFIED |

**Notes on Additional City Slugs & External Store:**
- Footer and `/locations` list additional city labels (`Bengaluru`, `Hyderabad`, `Pune`, `Surat`, `Jaipur`, `USA`, `Dubai`, `Australia`, `UK`, `Tanzania`), and top/sticky nav links externally to `https://shoptilakstonearts.com/`.
- Individual dynamic blog post slugs and project detail slugs are loaded client-side via API and were not enumerated in `sitemap.xml` (`UNAVAILABLE` in SSR crawl).
