import { brandConfig } from "@/data/brand";

/**
 * Generates an international WhatsApp deep link containing the relevant product/configuration
 * name and current page URL, strictly gated on a client-confirmed WhatsApp number.
 */
export function buildProductWhatsAppUrl(params: {
  productTitle?: string;
  pageUrl?: string;
}): string | null {
  const digits = brandConfig.contact.whatsappDigits;
  if (!brandConfig.contact.whatsappConfirmed || !digits) {
    return null;
  }

  const subject = params.productTitle
    ? `enquiry regarding ${params.productTitle}`
    : "custom marble temple enquiry";
  const urlPart = params.pageUrl ? ` (Page: ${params.pageUrl})` : "";
  const message = `Hello ${brandConfig.name}, I would like to submit an ${subject}${urlPart}.`;

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
