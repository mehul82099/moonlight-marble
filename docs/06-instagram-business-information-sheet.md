# Deliverable 6: Verified Instagram Business-Information Sheet

**Source Evaluated:** `https://www.instagram.com/moonlightstarmarblehub/`  
**Inspection Mode:** Unauthenticated HTTP `GET` (`curl -sS -L -A "Mozilla/5.0"`) on 2026-12-21.

---

## 1. Extracted Profile Fields

| Field | Extracted Value | Source URL / Location | Verification Status | Suitable for Website Publication? | Notes |
| --- | --- | --- | --- | --- | --- |
| **Displayed Business Name** | `Moonlight Star Marble Hub` | `<title>`, `meta[property="og:title"]`, `meta[name="description"]` at `https://www.instagram.com/moonlightstarmarblehub/` | **VERIFIED** | **Yes** | Confirmed across title, OG title, and description tags |
| **Instagram Handle** | `@moonlightstarmarblehub` | `<title>`, `og:title`, `og:url`, route params `username` | **VERIFIED** | **Yes** | Exact handle verified |
| **Canonical Profile URL** | `https://www.instagram.com/moonlightstarmarblehub/` | `link[rel="canonical"]`, `meta[property="og:url"]` | **VERIFIED** | **Yes** | Official social link |
| **Instagram Profile ID** | `57674886098` | SSR route config (`profile_id`) | **VERIFIED** | **No** (Internal only) | Metadata reference only |
| **Complete Bio (Public Snippet)** | `✨Luxury Marble Temples` / `🛕Custom-3D design & trusted by global homeowners` / `🛫Worldwide Shipping \| 2500+ Dream Temples Built` / `👉Start your journey today [DM]` | `meta[name="description"]` at `https://www.instagram.com/moonlightstarmarblehub/` | **VERIFIED (as profile bio text); Claims require CLIENT-CONFIRMED** | **Partial (framing only; unconfirmed stats/claims omitted)** | Contains promotional claims (`Custom-3D design`, `Worldwide Shipping`, `2500+ Dream Temples Built`). Per audit rules, `2500+` stat and shipping guarantees are **not** published as guaranteed facts without client confirmation |
| **Profile Picture / Avatar** | `150×150` JPEG CDN URL (`scontent.cdninstagram.com/...`) | `meta[property="og:image"]` | **VERIFIED (URL observed); Hotlinking prohibited** | **No (Needs high-res original)** | Too low resolution (`150×150`) and expiring CDN signature (`oe=...`); client must supply original logo SVG/PNG |
| **Follower / Post Counts** | `4,218 Followers, 153 Following, 257 Posts` | `meta[property="og:description"]` | **VERIFIED** | **No** | Excluded per specification ("Do not use follower counts, post counts, or engagement numbers as permanent website content") |
| **Profile / Business Category** | `SOURCE INACCESSIBLE — NOT VERIFIED` | Not exposed in unauthenticated HTML | **UNAVAILABLE** | **No** | Requires authenticated profile view or client input |
| **Tagline / Slogan** | `Luxury Marble Temples` *(bio opener — verify if official tagline)* | `meta[name="description"]` | **VERIFIED (bio text) / INFERRED (as tagline)** | **Requires Confirmation** | Needs client sign-off as formal headline/tagline |
| **Location / Service Area** | `SOURCE INACCESSIBLE — NOT VERIFIED` on Instagram; `Makrana, Rajasthan, India` on unverified third-party directories | Not in IG SSR HTML; `search_web` (`indiamart.com`, `exportersindia.com`, `blogspot.com`) | **UNAVAILABLE (IG) / INFERRED (3rd-party)** | **No (Omitted until confirmed)** | Unverified B2B directory listings refer to "Moon Light Star Marble Hub" in Makrana; client must confirm linkage and exact showroom/workshop address |
| **Public Business Address** | `SOURCE INACCESSIBLE — NOT VERIFIED` | Not in IG SSR HTML | **UNAVAILABLE** | **No** | Do not publish unconfirmed address |
| **Public Telephone Number** | `SOURCE INACCESSIBLE — NOT VERIFIED` on Instagram; `+91 80055 22523` / `+91 79493 36496` in third-party search | Not in IG SSR HTML; `search_web` (`blogspot.com`, `indiamart.com`) | **UNAVAILABLE (IG) / INFERRED (3rd-party)** | **No (Omitted until confirmed)** | Digits preserved verbatim as unverified reference only (`+91 80055 22523`); do not publish `tel:` link until client confirms ownership |
| **Public WhatsApp Number / Link** | `SOURCE INACCESSIBLE — NOT VERIFIED` on Instagram | Not in IG SSR HTML | **UNAVAILABLE** | **No** | Bio directs inquiries to `[DM]` on Instagram; WhatsApp number requires client confirmation |
| **Public Business Email** | `SOURCE INACCESSIBLE — NOT VERIFIED` | Not in IG SSR HTML | **UNAVAILABLE** | **No** | Client must supply official business email |
| **Business Hours** | `SOURCE INACCESSIBLE — NOT VERIFIED` | Not in IG SSR HTML | **UNAVAILABLE** | **No** | Omitted until confirmed |
| **External Website / Linktree / Bio Links** | `SOURCE INACCESSIBLE — NOT VERIFIED` | `PolarisProfilePageMultipleLinksModal` requires auth/client hydration | **UNAVAILABLE** | **No** | Cannot inspect Linktree or bio link modal without login |
| **Other Social Profiles** | `YouTube` channel referenced in `search_web` (`UNVERIFIED`); no links in IG bio metadata | `search_web` | **INFERRED / UNAVAILABLE** | **No** | Only `https://www.instagram.com/moonlightstarmarblehub/` is published |
| **Verified Badge / Certifications** | None observed in public metadata (`SOURCE INACCESSIBLE — NOT VERIFIED` for Meta Verified modal) | `https://www.instagram.com/moonlightstarmarblehub/` | **UNAVAILABLE** | **No** | No certifications or guarantees implied |

---

## 2. Promotional Claims Requiring Client Confirmation

1. **"Custom-3D design & trusted by global homeowners"** — Requires client confirmation of actual 2D/3D CAD workflow and deliverables.
2. **"Worldwide Shipping"** — Requires client confirmation of supported destination countries, crating standards, customs handling, and transit insurance terms.
3. **"2500+ Dream Temples Built"** — Requires client-verified evidence before appearing as a website statistic (omitted from rendered production UI).
