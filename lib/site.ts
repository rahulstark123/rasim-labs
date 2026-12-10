const DEFAULT_SITE_URL = "https://rasimlabs.store";

export const SITE = {
  name: "Rasim Labs",
  legalName: "Rasim Labs",
  /** Set NEXT_PUBLIC_SITE_URL in .env.local / Vercel to override. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, ""),
  domain: "rasimlabs.com",
  /** TODO: Replace with your real contact email. */
  email: "hello@rasimlabs.com",
  tagline: "Software that eases your everyday work.",
  description:
    "Rasim Labs builds affordable, secure software for healthcare, business, education, retail and hospitality. Proudly Indian, built for businesses everywhere, with support that stays with you.",
  keywords: [
    "Rasim Labs",
    "software company India",
    "clinic management software",
    "doctor appointment booking",
    "electronic medical records India",
    "e-prescription software",
    "GST billing software",
    "CRM for small business",
    "school management software",
    "coaching institute software",
    "point of sale software",
    "hospitality software India",
    "restaurant billing software",
    "AI automation",
  ],
  locale: "en_IN",
};

/** Future subdomain for each domain, e.g. healthcare.rasimlabs.com. */
export function domainUrl(subdomain: string) {
  return `https://${subdomain}.${SITE.domain}`;
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/apple-icon`,
  description: SITE.description,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SITE.email,
    areaServed: "IN",
    availableLanguage: "English",
  },
  knowsAbout: [
    "Healthcare software",
    "Business software",
    "Education software",
    "Retail and e-commerce software",
    "Hospitality software",
    "AI automation",
  ],
  // TODO: Add official social profile URLs here (LinkedIn, X, Instagram, YouTube).
  sameAs: [] as string[],
};
