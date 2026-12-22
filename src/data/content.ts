import { asset } from "@/lib/asset";
export interface ProcessStepItem {
  step: number;
  title: string;
  summary: string;
  whatYouDo: string;
  whatWeDo: string;
  stageTag: string;
}

export const FIVE_STEP_PROCESS: ProcessStepItem[] = [
  {
    step: 1,
    title: "Share Your Space & Vision",
    summary:
      "Send your wall or room dimensions, reference inspirations, and preferred deity placement through our enquiry form or Instagram DM.",
    whatYouDo: "Share wall width, ceiling height, and room photographs.",
    whatWeDo: "Review spatial constraints and align on layout priorities.",
    stageTag: "Initial Consultation",
  },
  {
    step: 2,
    title: "Custom 3D Concept Design",
    summary:
      "Before stone carving starts, review a custom architectural 3D elevation tailored to your room proportions and aesthetic preferences.",
    whatYouDo: "Review the 3D proportions, arch profile, and storage layout.",
    whatWeDo: "Refine elevations and finalize dimensions for workshop drafting.",
    stageTag: "3D Design Preview",
  },
  {
    step: 3,
    title: "Quote & Production Confirmation",
    summary:
      "Once the design direction and scope are confirmed, we share a clear quotation and milestone schedule tailored to your project.",
    whatYouDo: "Confirm final drawing specs and commercial terms.",
    whatWeDo: "Prepare working templates and schedule marble crafting.",
    stageTag: "Scope Confirmed",
  },
  {
    step: 4,
    title: "Crafting & Visual Updates",
    summary:
      "Each panel, pillar, and carved detail is shaped carefully and verified against your approved layout prior to crating.",
    whatYouDo: "Review progress photographs and confirm readiness.",
    whatWeDo: "Dry-fit components and share visual verification before packing.",
    stageTag: "Pre-Dispatch Review",
  },
  {
    step: 5,
    title: "Protected Dispatch & Guidance",
    summary:
      "Components are packed with protective crating for domestic or international transit with coordinated assembly guidance.",
    whatYouDo: "Prepare your designated prayer alcove for arrival.",
    whatWeDo: "Coordinate protective dispatch and remote/on-site fitting guidance.",
    stageTag: "Delivery & Setup",
  },
];

export interface CraftingStage {
  step: number;
  title: string;
  body: string;
  takeaway: string;
  image: string;
  alt: string;
}

export const FOUR_CRAFTING_STAGES: CraftingStage[] = [
  {
    step: 1,
    title: "Measured Working Drawings",
    body: "Every project begins from your verified wall width, depth, and ceiling clearance so columns, archways, and base storage fit cleanly into the room.",
    takeaway: "Proportioned to your room before cutting starts.",
    image: asset("/media/photos/DX10cmlSZUY-800.webp"),
    alt: "Architectural elevation drafting sheet showing proportional guidelines",
  },
  {
    step: 2,
    title: "Carved Archwork & Lattice Panels",
    body: "Fluted pillars, cusped arches, and side jali panels are articulated to balance visual lightness with architectural stability.",
    takeaway: "Consistent carving depth and clean edge geometry.",
    image: asset("/media/photos/DQmDZmIks0R-800.webp"),
    alt: "Carved marble arch and lattice geometry studio elevation",
  },
  {
    step: 3,
    title: "Detailing & Surface Finishing",
    body: "Inlay borders, pedestal trims, and subtle metallic accents are aligned carefully against the approved 3D elevation.",
    takeaway: "Cohesive finish across every visible plane.",
    image: asset("/media/photos/DIUdvpgzVFO-800.webp"),
    alt: "Marble temple pillar and halo detailing concept",
  },
  {
    step: 4,
    title: "Dry-Fit Inspection & Crating",
    body: "Modular sections are checked for alignment and packaged in numbered protective sections for smooth installation at destination.",
    takeaway: "Verified alignment prior to leaving the studio.",
    image: asset("/media/photos/DRZkHgnEiVv-800.webp"),
    alt: "Numbered modular crating illustration for safe marble dispatch",
  },
];

export interface FaqItem {
  id: string;
  category: "process" | "design" | "shipping";
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-dimensions",
    category: "process",
    question: "What details should I share before requesting a marble temple quote?",
    answer:
      "Share your available wall width, depth, and ceiling height in feet or inches, along with one or two photos of the room corner or alcove. That lets our team suggest appropriate proportions and prepare a realistic 3D concept.",
  },
  {
    id: "faq-3d",
    category: "design",
    question: "Do I get to preview a custom 3D design before production?",
    answer:
      "Yes. Custom 3D design visualization is central to our consultation flow so homeowners and interior designers can review proportions, storage drawers, and arch profiles before stone crafting begins. Exact fee and revision terms are confirmed in your written consultation quote.",
  },
  {
    id: "faq-pricing",
    category: "process",
    question: "Why are exact prices not listed directly on every configuration card?",
    answer:
      "Every custom marble temple depends on exact dimensions, carving density, inlay work, and destination logistics. Submitting an enquiry ensures you receive an accurate, project-specific quotation rather than an unverified estimate.",
  },
  {
    id: "faq-shipping",
    category: "shipping",
    question: "Can Moonlight Star Marble Hub coordinate shipping outside our city or internationally?",
    answer:
      "Yes, we welcome both domestic India and international enquiries. Eligible countries, crating specifications, transit timelines, and local installation guidance are confirmed directly per destination during your consultation.",
  },
  {
    id: "faq-designers",
    category: "design",
    question: "Do you work with interior designers and architects on residential projects?",
    answer:
      "Yes. Designers can select the interior designer option in our consultation form to coordinate dimensions, electrical back-lighting provisions, and 3D elevation approvals with our team.",
  },
];

export interface PlanningGuide {
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  alt: string;
  href: string;
}

export const PLANNING_GUIDES: PlanningGuide[] = [
  {
    slug: "measuring-alcove",
    title: "How to Measure Your Home Prayer Alcove Before Consultation",
    excerpt:
      "A quick checklist covering width, depth clearance, skirting offsets, and concealed power points for warm temple lighting.",
    readTime: "Guide · Dimensions",
    image: asset("/media/compare-blueprint.svg"),
    alt: "Measured wall alcove diagram for marble temple placement",
    href: "/how-it-works",
  },
  {
    slug: "custom-3d-workflow",
    title: "What to Expect in Your Custom 3D Temple Design Session",
    excerpt:
      "How proportions, deity seating tiers, and lower storage cabinetry come together visually before stone carving starts.",
    readTime: "Guide · 3D Design",
    image: asset("/media/photos/DX10cmlSZUY-800.webp"),
    alt: "2D and 3D marble temple planning elevation",
    href: "/for-designers",
  },
  {
    slug: "domestic-international-prep",
    title: "Preparing for Modular Marble Crating & Installation",
    excerpt:
      "Key doorway, elevator, and floor-protection checks that make temple uncrating and assembly smooth anywhere.",
    readTime: "Guide · Dispatch",
    image: asset("/media/photos/DRZkHgnEiVv-800.webp"),
    alt: "Protective modular marble temple crating concept",
    href: "/international",
  },
];
