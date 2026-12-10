import type { IconKey } from "@/lib/icons";

export type NavItem = {
  label: string;
  href: string;
};

export type Domain = {
  id: string;
  title: string;
  /** Used to build the future subdomain, e.g. "healthcare" -> healthcare.rasimlabs.com */
  subdomain: string;
  icon: IconKey;
  description: string;
  features: string[];
  /** "live" shows a Live badge and an optional link to the product. Anything else shows "Launching soon". */
  status?: "live" | "soon";
  liveHref?: string;
  /** Products or apps in this industry. Empty or missing means none yet. */
  products?: Product[];
};

export type Product = {
  name: string;
  brand?: string;
  description: string;
  links: { label: string; href: string }[];
};

export type IconPoint = {
  title: string;
  description: string;
  icon: IconKey;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  organisation: string;
};

export type LegalSection = {
  heading: string;
  body: string[];
};
