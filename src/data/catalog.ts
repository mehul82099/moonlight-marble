import type { VerificationStatus } from "./brand";

export type CatalogCategoryId =
  | "pooja-rooms"
  | "dream-temples"
  | "wall-alcoves"
  | "custom-sanctuaries";

export interface SanctuaryConfiguration {
  id: string;
  slug: string;
  title: string;
  category: CatalogCategoryId;
  categoryLabel: string;
  scaleLabel: string;
  proportionNote: string;
  summary: string;
  designFocus: string[];
  image: string;
  alt: string;
  mediaStatus: VerificationStatus;
  /** True only when client supplies exact verified dimensions/pricing */
  specsConfirmed: boolean;
}

export const CATALOG_CATEGORIES: { id: "all" | CatalogCategoryId; label: string }[] = [
  { id: "all", label: "All Configurations" },
  { id: "pooja-rooms", label: "Pooja Rooms" },
  { id: "dream-temples", label: "Marble Temples" },
  { id: "wall-alcoves", label: "Compact Alcoves" },
  { id: "custom-sanctuaries", label: "Grand Sanctuaries" },
];

/**
 * Spatial configuration series modeled cleanly on the audited reference architecture.
 * Specific SKU titles, stone grades, dimensions, and prices are withheld until the
 * client supplies verified product records from @moonlightstarmarblehub.
 */
export const POOJA_ROOM_TIERS: SanctuaryConfiguration[] = [
  {
    id: "tier-compact-alcove",
    slug: "compact-pooja-alcove",
    title: "Compact Apartment Alcove",
    category: "wall-alcoves",
    categoryLabel: "Compact Alcoves",
    scaleLabel: "Apartment Niche Scale",
    proportionNote: "Tailored for dedicated wall recesses and serene living-room corners",
    summary:
      "Clean marble backdrop framing, concealed warm lighting channels, and integrated lower storage proportions designed around your measured niche.",
    designFocus: [
      "Measured to exact niche width, depth, and ceiling clearance",
      "3D concept elevation shared for approval before crafting",
      "Balanced proportions for framed idols and daily prayer essentials",
    ],
    image: "/media/tier-compact.svg",
    alt: "Architectural concept illustration of a compact wall-integrated white marble temple alcove",
    mediaStatus: "PROPOSED",
    specsConfirmed: false,
  },
  {
    id: "tier-classic-pavilion",
    slug: "classic-marble-temple",
    title: "Classic Pillared Mandir",
    category: "dream-temples",
    categoryLabel: "Marble Temples",
    scaleLabel: "Mid-Scale Home Unit",
    proportionNote: "Balanced fluted pillars, carved archwork, and raised sanctum platform",
    summary:
      "Traditional architectural temple composition pairing carved columns and arched framing with thoughtful everyday worship storage.",
    designFocus: [
      "Custom column spacing aligned to your idol placement plan",
      "3D preview modeling lighting, arch profile, and pedestal height",
      "Quote prepared after reviewing your room photos and dimensions",
    ],
    image: "/media/tier-classic.svg",
    alt: "Architectural concept illustration of a fluted-pillar marble home temple pavilion",
    mediaStatus: "PROPOSED",
    specsConfirmed: false,
  },
  {
    id: "tier-dedicated-pooja-room",
    slug: "dedicated-pooja-room",
    title: "Dedicated Pooja Room Suite",
    category: "pooja-rooms",
    categoryLabel: "Pooja Rooms",
    scaleLabel: "Full Room Architecture",
    proportionNote: "Coordinated wall cladding, carved backdrop panels, and floor plinths",
    summary:
      "Full-room spiritual sanctuary planning integrating carved marble panels, side lattice screens, and coordinated flooring around your architectural plan.",
    designFocus: [
      "Site layout coordination for homeowners and interior architects",
      "3D spatial visualization of wall panels, lighting, and entry framing",
      "Modular panel planning for clean site fitment",
    ],
    image: "/media/tier-grand.svg",
    alt: "Architectural concept illustration of a full-room bespoke marble sanctuary with stepped shikhar dome",
    mediaStatus: "PROPOSED",
    specsConfirmed: false,
  },
  {
    id: "tier-custom-3d-commission",
    slug: "bespoke-3d-sanctuary",
    title: "Custom 3D Architectural Sanctuary",
    category: "custom-sanctuaries",
    categoryLabel: "Grand Sanctuaries",
    scaleLabel: "Bespoke Commission",
    proportionNote: "Custom-engineered 3D elevation tailored to villas and spacious sanctuaries",
    summary:
      "From initial room survey through custom 3D visualization, every arch profile, dome tier, and inlay border is drafted specifically for your home.",
    designFocus: [
      "One-on-one spatial consultation and custom 3D elevation",
      "Tailored traditional, minimalist, or Jain-inspired architectural language",
      "Domestic and international dispatch coordination available on enquiry",
    ],
    image: "/media/tier-bespoke.svg",
    alt: "Architectural 3D CAD elevation drawing of a custom carved marble mandir with brass accents",
    mediaStatus: "PROPOSED",
    specsConfirmed: false,
  },
];

export const TEMPLE_WIDTH_TIERS: SanctuaryConfiguration[] = [
  {
    id: "width-petite",
    slug: "petite-wall-temple",
    title: "Compact Wall-Mounted & Niche Series",
    category: "wall-alcoves",
    categoryLabel: "Compact Alcoves",
    scaleLabel: "Space-Saving Proportion",
    proportionNote: "Designed for compact urban residences and study corners",
    summary:
      "Thoughtfully scaled marble shrines built around existing wall widths without crowding surrounding living areas.",
    designFocus: [
      "Custom scaled around exact wall dimensions",
      "Clean storage drawer integration",
      "3D preview before stone cutting begins",
    ],
    image: "/media/tier-compact.svg",
    alt: "Compact marble home temple concept for urban apartments",
    mediaStatus: "PROPOSED",
    specsConfirmed: false,
  },
  {
    id: "width-standard",
    slug: "balanced-living-room-temple",
    title: "Balanced Family Pavilion Series",
    category: "dream-temples",
    categoryLabel: "Marble Temples",
    scaleLabel: "Standard Living Space",
    proportionNote: "Generous sanctum depth for multi-deity seating and diya ledges",
    summary:
      "Our versatile centerpiece silhouette balancing carved traditional arches with calm contemporary lines.",
    designFocus: [
      "Custom idol seating tier and pull-out prasad tray options",
      "Warm backlit halo and arch detailing in 3D preview",
      "Prepared to your ceiling height",
    ],
    image: "/media/tier-classic.svg",
    alt: "Classic family-scale marble temple pavilion concept",
    mediaStatus: "PROPOSED",
    specsConfirmed: false,
  },
  {
    id: "width-statement",
    slug: "statement-shikhar-mandir",
    title: "Statement Shikhar Sanctuary Series",
    category: "pooja-rooms",
    categoryLabel: "Pooja Rooms",
    scaleLabel: "Feature Wall Scale",
    proportionNote: "Commanding multi-pillar presence for dedicated prayer alcoves",
    summary:
      "Elevated dome or shikhar silhouettes framed by lattice side panels and architectural base cabinetry.",
    designFocus: [
      "Full 3D modeling of shikhar height and wall clearance",
      "Coordinated marble base platform and backdrop detailing",
      "Step-by-step progress photo verification",
    ],
    image: "/media/tier-grand.svg",
    alt: "Statement shikhar marble temple concept illustration",
    mediaStatus: "PROPOSED",
    specsConfirmed: false,
  },
  {
    id: "width-architectural",
    slug: "architectural-room-commission",
    title: "Bespoke Room & Jain-Inspired Commissions",
    category: "custom-sanctuaries",
    categoryLabel: "Grand Sanctuaries",
    scaleLabel: "Architectural Scale",
    proportionNote: "Custom multi-panel sanctuaries and traditional devotional rooms",
    summary:
      "Full architectural marble temple installations drafted in 3D for residences, designer villas, and community prayer halls.",
    designFocus: [
      "Dedicated collaboration with your interior architect or contractor",
      "Custom carved motifs, pillars, and modular joinery plans",
      "Numbered modular packing for smooth on-site assembly",
    ],
    image: "/media/tier-bespoke.svg",
    alt: "Custom 3D architectural marble sanctuary elevation concept",
    mediaStatus: "PROPOSED",
    specsConfirmed: false,
  },
];

export const ALL_CONFIGURATIONS: SanctuaryConfiguration[] = [
  ...POOJA_ROOM_TIERS,
  ...TEMPLE_WIDTH_TIERS.slice(1, 3),
];
