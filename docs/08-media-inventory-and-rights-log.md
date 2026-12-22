# Deliverable 8: Media Inventory and Rights / Approval Log

## 1. Observed Source Media Status

| Asset ID | Observed Source | Type / Dimensions | Rights & Usage Status | Action Taken |
| --- | --- | --- | --- | --- |
| `IG-AVATAR-01` | `https://www.instagram.com/moonlightstarmarblehub/` (`og:image`) | Profile thumbnail JPEG (`150×150` px) | Observed on client profile; CDN URL expires & resolution too low; hotlinking prohibited | **Not hotlinked.** Marked for replacement with client-supplied vector/high-res logo |
| `IG-POSTS-MEDIA` | 257 posts on `@moonlightstarmarblehub` | Images, carousels, reels | **SOURCE INACCESSIBLE — NOT VERIFIED** (requires Instagram auth or client export) | **Omitted.** Zero unverified Instagram images/videos downloaded or hotlinked |
| `REF-SITE-MEDIA` | `https://www.tilakstonearts.com/` | Reference company photos & videos | Belongs to Tilak Stone Arts; copying strictly prohibited | **Zero reference media copied or hotlinked** |

---

## 2. Local Website Visual Assets (`PROPOSED` Placeholder Architectural Media)

Because no original client photographs or videos were supplied in `/workspace/moonlight-marble` and Instagram feed media is inaccessible without authentication, **original bespoke architectural illustrations and geometric stone-elevation SVGs/WebP assets** were authored locally in `public/media/` so the production layout renders cleanly with zero broken images, zero hotlinked social URLs, and zero reference-company photography.

| Asset ID | Local Path | Dimensions / Ratio | Placement | Proposed Alt Text | Status / Client Action |
| --- | --- | --- | --- | --- | --- |
| `MM-BRAND-MARK` | `public/media/brand-mark.svg` | `120×120` (`1:1`) | Header, Footer, Favicon | `Moonlight Star Marble Hub architectural monogram` | **PROPOSED** — Replace with official client logo file |
| `MM-HERO-ARCH` | `public/media/hero-sanctuary.svg` | `1920×1080` (`16:9`) | Homepage Hero & Collection Heroes | `Architectural architectural elevation of a carved white marble home temple alcove with soft warm illumination` | **PROPOSED** — Replace with authorized client hero photo or muted MP4/WebM video |
| `MM-TIER-COMPACT` | `public/media/tier-compact.svg` | `800×1000` (`4:5`) | Collection Tier Grid (Compact / Study Alcove) | `Architectural concept illustration of a compact wall-integrated white marble temple alcove` | **PROPOSED** — Replace with verified client photo |
| `MM-TIER-CLASSIC` | `public/media/tier-classic.svg` | `800×1000` (`4:5`) | Collection Tier Grid (Classic Pavilion) | `Architectural concept illustration of a fluted-pillar marble home temple pavilion` | **PROPOSED** — Replace with verified client photo |
| `MM-TIER-GRAND` | `public/media/tier-grand.svg` | `800×1000` (`4:5`) | Collection Tier Grid (Grand Sanctuary) | `Architectural concept illustration of a full-room bespoke marble sanctuary with stepped shikhar dome` | **PROPOSED** — Replace with verified client photo |
| `MM-TIER-BESPOKE` | `public/media/tier-bespoke.svg` | `800×1000` (`4:5`) | Collection Tier Grid (Custom 3D Architectural) | `Architectural 3D CAD elevation drawing of a custom carved marble mandir with brass accents` | **PROPOSED** — Replace with verified client photo / 3D render |
| `MM-COMPARE-BEFORE` | `public/media/compare-blueprint.svg` | `1200×800` (`3:2`) | Before & After Comparison Slider (Left / Before) | `Measured interior wall alcove architectural wireframe prior to marble temple installation` | **PROPOSED** — Replace with verified before photo |
| `MM-COMPARE-AFTER` | `public/media/compare-sanctuary.svg` | `1200×800` (`3:2`) | Before & After Comparison Slider (Right / After) | `Finished bespoke carved marble sanctuary installation view` | **PROPOSED** — Replace with verified after photo |
| `MM-CRAFT-ATELIER` | `public/media/craft-atelier.svg` | `1200×900` (`4:3`) | Workshop & About Visuals | `Architectural stone-carving drafting and assembly studio elevation illustration` | **PROPOSED** — Replace with authorized workshop photographs |
| `MM-DESIGN-HUB` | `public/media/design-hub-plan.svg` | `1200×800` (`3:2`) | 3D Design Preview, How It Works, For Designers, FAQ Hero | `2D and 3D marble temple architectural design consultation sheet` | **PROPOSED** — Replace with authorized 3D design renders |
| `MM-INTL-CRATE` | `public/media/international-crate.svg` | `1200×900` (`4:3`) | International Enquiries Hero, Studio Lightbox, Crating Stage | `Protective modular marble packaging illustration for domestic and international transit` | **PROPOSED** — Replace with verified crating photography |

*Count summary:* `11` SVG files stored locally under `public/media/`.  
*Audio & Video Rights Check:* No third-party audio or Instagram reel audio tracks are embedded. Any future client-supplied reels must have cleared audio or be rendered muted/stripped to clean architectural video.
