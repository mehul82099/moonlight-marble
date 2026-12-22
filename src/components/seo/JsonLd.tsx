import React from "react";
import { brandConfig } from "@/data/brand";

export function OrganizationJsonLd() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brandConfig.name,
    url: brandConfig.siteUrl,
    logo: `${brandConfig.siteUrl}${brandConfig.logoPath}`,
    sameAs: [brandConfig.instagramUrl],
  };

  if (
    brandConfig.contact.phoneConfirmed ||
    brandConfig.contact.emailConfirmed
  ) {
    schema.contactPoint = {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      ...(brandConfig.contact.phone ? { telephone: brandConfig.contact.phone } : {}),
      ...(brandConfig.contact.email ? { email: brandConfig.contact.email } : {}),
    };
  }

  if (brandConfig.contact.addressConfirmed && brandConfig.contact.address) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: brandConfig.contact.address,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brandConfig.name,
    url: brandConfig.siteUrl,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${brandConfig.siteUrl}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
