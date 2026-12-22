import { asset } from "@/lib/asset";
export interface NavVisualItem {
  label: string;
  href: string;
  image: string;
  alt: string;
}

export interface NavItem {
  label: string;
  href?: string;
  badge?: string;
  children?: { label: string; href: string }[];
  visuals?: NavVisualItem[];
}

export const HEADER_NAV: NavItem[] = [
  {
    label: "House of Moonlight",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Planning Guides & FAQs", href: "/faq" },
      { label: "Client Reviews", href: "/testimonials" },
      { label: "Contact & Consultation", href: "/contact" },
    ],
    visuals: [
      {
        label: "About Our Studio",
        href: "/about",
        image: asset("/media/photos/DQmDZmIks0R-800.webp"),
        alt: "Moonlight Star Marble Hub architectural design overview",
      },
      {
        label: "5-Step Process",
        href: "/how-it-works",
        image: asset("/media/photos/DX10cmlSZUY-800.webp"),
        alt: "Custom 3D temple design consultation workflow",
      },
      {
        label: "Consultation & DM",
        href: "/contact",
        image: asset("/media/photos/hero-1920.webp"),
        alt: "Custom marble sanctuary consultation",
      },
    ],
  },
  {
    label: "Our Creations",
    children: [
      { label: "Pooja Rooms", href: "/pooja-rooms" },
      { label: "Marble Temples", href: "/marble-temples" },
      { label: "Custom Sanctuaries", href: "/custom-sanctuaries" },
    ],
    visuals: [
      {
        label: "Pooja Rooms",
        href: "/pooja-rooms",
        image: asset("/media/photos/DR9marQEseb-800.webp"),
        alt: "Full-room marble pooja sanctuary concept",
      },
      {
        label: "Marble Temples",
        href: "/marble-temples",
        image: asset("/media/photos/DIUdvpgzVFO-800.webp"),
        alt: "Classic fluted-pillar marble temple concept",
      },
      {
        label: "Compact Alcoves",
        href: "/marble-temples#configurations",
        image: asset("/media/photos/Dadf5vGyzbB-800.webp"),
        alt: "Compact apartment wall marble temple concept",
      },
      {
        label: "Custom Sanctuaries",
        href: "/custom-sanctuaries",
        image: asset("/media/photos/DQy9aVnEkR8-800.webp"),
        alt: "Custom 3D architectural marble sanctuary elevation",
      },
    ],
  },
  {
    label: "Services",
    children: [
      { label: "Worldwide Dispatch Inquiries", href: "/international" },
      { label: "For Interior Designers", href: "/for-designers" },
      { label: "Custom 3D Design Workflow", href: "/how-it-works" },
    ],
    visuals: [
      {
        label: "International Dispatch",
        href: "/international",
        image: asset("/media/photos/DRZkHgnEiVv-800.webp"),
        alt: "Protective modular crating for marble temple dispatch",
      },
      {
        label: "Interior Designers",
        href: "/for-designers",
        image: asset("/media/photos/DX10cmlSZUY-800.webp"),
        alt: "2D and 3D design coordination for architects",
      },
    ],
  },
  { label: "How It Works", href: "/how-it-works" },
  { label: "For Designers", href: "/for-designers" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Moonlight Star",
    links: [
      { label: "About Us", href: "/about" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Client Reviews", href: "/testimonials" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Creations",
    links: [
      { label: "Marble Temples", href: "/marble-temples" },
      { label: "Pooja Rooms", href: "/pooja-rooms" },
      { label: "Custom Sanctuaries", href: "/custom-sanctuaries" },
      { label: "For Interior Designers", href: "/for-designers" },
      { label: "International Enquiries", href: "/international" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
  {
    title: "Planning & Help",
    links: [
      { label: "FAQs", href: "/faq" },
      { label: "Book Consultation", href: "/#enquire" },
      {
        label: "Instagram (@moonlightstarmarblehub)",
        href: "https://www.instagram.com/moonlightstarmarblehub/",
        external: true,
      },
    ],
  },
];
