export interface ApprovedTestimonial {
  id: string;
  quote: string;
  sourceUrl: string;
  date?: string;
  productMentioned?: string;
  consented: boolean;
  displayName: string;
  rating?: number;
}

/**
 * Approved client testimonials ONLY.
 * Currently empty because @moonlightstarmarblehub comments/reviews are behind
 * Instagram authentication and no written-consent client reviews were supplied.
 * Live review sections remain hidden while this array is empty.
 */
export const approvedTestimonials: ApprovedTestimonial[] = [];
