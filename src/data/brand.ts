import { asset } from "@/lib/asset";
export type VerificationStatus =
  | "VERIFIED"
  | "CLIENT-CONFIRMED"
  | "INFERRED"
  | "UNAVAILABLE"
  | "PROPOSED";

export interface VerifiedClaim<T> {
  value: T;
  status: VerificationStatus;
  source: string;
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://mehul82099.github.io/moonlight-marble";

// Published by the business itself: repeated as the contact number at the end of
// nearly every caption on @moonlightstarmarblehub.
// Source: Instagram captions, pulled 2026-12-22. Override with NEXT_PUBLIC_CONFIRMED_PHONE.
const confirmedPhone =
  process.env.NEXT_PUBLIC_CONFIRMED_PHONE?.trim() || "+91 8005522523";
const confirmedWhatsapp =
  process.env.NEXT_PUBLIC_CONFIRMED_WHATSAPP?.trim() || "+91 8005522523";
const confirmedEmail = process.env.NEXT_PUBLIC_CONFIRMED_EMAIL?.trim() || "";
const confirmedAddress =
  process.env.NEXT_PUBLIC_CONFIRMED_ADDRESS?.trim() || "";

/**
 * Centralized brand configuration for Moonlight Star Marble Hub.
 * Unconfirmed contact details and promotional metrics default to empty/false
 * so unverified claims are never exposed on the production storefront.
 */
export const brandConfig = {
  name: "Moonlight Star Marble Hub",
  shortName: "Moonlight Star",
  handle: "@moonlightstarmarblehub",
  instagramUrl: "https://www.instagram.com/moonlightstarmarblehub/",
  siteUrl,
  logoPath: asset("/media/brand-mark.svg"),
  /**
   * Verified text observed in public Instagram meta description;
   * specific numeric/shipping guarantees remain disabled until client sign-off.
   */
  verifiedFocus: "Bespoke Marble Temples & Custom 3D Sanctuary Design",
  contact: {
    phone: confirmedPhone || null,
    phoneConfirmed: Boolean(confirmedPhone),
    whatsappDigits: confirmedWhatsapp.replace(/\D/g, "") || null,
    whatsappDisplay: confirmedWhatsapp || null,
    whatsappConfirmed: Boolean(confirmedWhatsapp),
    email: confirmedEmail || null,
    emailConfirmed: Boolean(confirmedEmail),
    address: confirmedAddress || null,
    addressConfirmed: Boolean(confirmedAddress),
    hours: null as string | null,
  },
  /**
   * Numeric stats and third-party directory claims stay off until client provides
   * verifiable documentation (`CLIENT-CONFIRMED`).
   */
  showUnverifiedProjectCounts: false,
  bioClaimsPendingConfirmation: [
    "Custom-3D design workflow & deliverables",
    "Worldwide Shipping regions, crating terms & installation scope",
    "2500+ Dream Temples Built historical count",
  ],
} as const;
