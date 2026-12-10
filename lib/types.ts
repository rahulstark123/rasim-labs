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
