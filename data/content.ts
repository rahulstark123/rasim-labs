/**
 * All editable copy for the landing page lives here.
 * Edit text in this file; components only render what is defined here.
 */
import type { Domain, FaqItem, IconPoint, LegalSection, NavItem, Testimonial } from "@/lib/types";

export const NAV_LINKS: NavItem[] = [
  { label: "Industries", href: "/#solutions" },
  { label: "How We Work", href: "/#how-we-work" },
  { label: "Why Us", href: "/#why-us" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export const HERO = {
  eyebrow: "Proudly Indian. Built for businesses everywhere.",
  headline: "Software that eases",
  headlineAccent: "your everyday work.",
  subheadline:
    "Rasim Labs is one company building simple, secure and affordable software for doctors, business owners, schools, shops and startups, in India and around the world. Choose the industry that fits your work.",
  primaryCta: { label: "Get Started", href: "/#contact" },
  secondaryCta: { label: "Explore industries", href: "/#solutions" },
};

export const SOLUTIONS_INTRO = {
  eyebrow: "Industries",
  title: "Industries we serve",
  description:
    "Each industry has its own everyday work. We build tools for it, one product at a time.",
  status: "Products launching soon",
};

export const DOMAINS: Domain[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    subdomain: "healthcare",
    icon: "stethoscope",
    description: "Tools for doctors and clinics that save time at the front desk and in the consulting room.",
    features: [
      "Appointment booking and reminders",
      "Digital patient records (EMR)",
      "E-prescriptions",
      "Billing and receipts",
    ],
  },
  {
    id: "business",
    title: "Business",
    subdomain: "business",
    icon: "briefcase",
    description: "Simple solutions for small and medium businesses to manage customers, sales, stock and staff.",
    features: ["CRM and lead tracking", "Invoicing and GST billing", "Inventory management", "HR, attendance and analytics"],
  },
  {
    id: "education",
    title: "Education",
    subdomain: "education",
    icon: "graduation-cap",
    description: "Tools for schools, coaching institutes and teachers to run classes and fees smoothly.",
    features: ["Online learning (LMS)", "Attendance tracking", "Fee management", "Online tests and results"],
  },
  {
    id: "retail",
    title: "Retail & E-commerce",
    subdomain: "retail",
    icon: "shopping-bag",
    description: "Point-of-sale and online store tools to sell in your shop and online from one place.",
    features: ["Point of sale (POS)", "Online store", "Order management", "Stock kept in sync"],
  },
  {
    id: "hospitality",
    title: "Hospitality",
    subdomain: "hospitality",
    icon: "utensils",
    description: "Tools for restaurants, cafes and hotels to manage orders, billing and stock.",
    features: ["Order and table management", "Billing and GST invoices", "Kitchen and stock tracking", "Staff attendance"],
  },
];

export const HEALTHCARE = {
  eyebrow: "Healthcare spotlight",
  title: "Spend more time with patients, less time on paperwork.",
  description:
    "Our clinic tools are designed for busy doctors and small clinics. Everything from booking to records stays in one simple place.",
  benefits: [
    {
      title: "Save time",
      description: "Book, search and manage appointments in a few clicks instead of registers and phone calls.",
      icon: "clock",
    },
    {
      title: "Fewer missed appointments",
      description: "Automatic reminders help patients remember their visits and keep your schedule full.",
      icon: "bell",
    },
    {
      title: "Digital records",
      description: "Every patient's history, prescriptions and reports in one secure place, ready when you need them.",
      icon: "file-heart",
    },
  ] satisfies IconPoint[],
  cta: { label: "Book a free demo", href: "/#contact" },
};

export const HOW_WE_WORK = {
  eyebrow: "How we work",
  title: "A clear, four-step process",
  description: "No jargon and no surprises. You know what happens at every stage.",
  steps: [
    {
      title: "Understand",
      description: "We listen to how your work runs today and what slows you down.",
      icon: "search",
    },
    {
      title: "Design",
      description: "We plan a simple flow and show you how the tool will look before we build it.",
      icon: "design",
    },
    {
      title: "Build",
      description: "We build, test and refine the software with your feedback at each step.",
      icon: "build",
    },
    {
      title: "Support",
      description: "We launch, train your team and stay with you after go-live.",
      icon: "support",
    },
  ] satisfies IconPoint[],
};

export const WHY_US = {
  eyebrow: "Why Rasim Labs",
  title: "Proudly Indian. Built to work anywhere.",
  description: "We focus on what matters to you: value for money, reliable tools and a team you can call.",
  points: [
    {
      title: "Affordable for every business",
      description: "Fair pricing that makes good software possible for clinics, shops and schools of every size, wherever they are.",
      icon: "indian-rupee",
    },
    {
      title: "Proudly Indian team",
      description: "We are an Indian company and proud of it. Our team supports you in simple, plain English, wherever you work.",
      icon: "flag",
    },
    {
      title: "Secure and reliable",
      description: "Your data is protected with sensible security practices and regular backups.",
      icon: "shield-check",
    },
    {
      title: "Set up for your workflow",
      description: "We adapt the software to the way you already work, not the other way around.",
      icon: "sliders",
    },
    {
      title: "Fast delivery",
      description: "We focus on the features you need first, so you can start using the tool sooner.",
      icon: "zap",
    },
    {
      title: "Ongoing support",
      description: "Help, updates and training continue after launch, not just until the handover.",
      icon: "headset",
    },
  ] satisfies IconPoint[],
};

/** Meaning of the name "Rasim". Source: Arabic root ر-س-م (to draw, sketch, design). */
export const NAME_MEANING = {
  eyebrow: "The name",
  title: "What Rasim means",
  body: "Rasim comes from the Arabic root ر-س-م, which means to draw, sketch or design. A rasim is one who draws a plan before anything is built.",
  closing: "That is how we work: plan carefully, design simply, then build software that lasts.",
} as const;

/** Company beliefs in Rasim Labs' own voice. No personal names or quotes. */
export const HOW_WE_THINK = {
  eyebrow: "How we think",
  title: "Simple first. Built to last.",
  description: "A few beliefs that guide every product we build.",
  points: [
    {
      title: "Understand the work first",
      description:
        "We start by seeing how people actually work. Good software begins with the real day, not with a long feature list.",
      icon: "search",
    },
    {
      title: "Make work lighter, not bigger",
      description:
        "Every feature has to remove a step or a worry. If it adds clutter, we leave it out.",
      icon: "zap",
    },
    {
      title: "Be honest about price and time",
      description:
        "We tell you the price and the timeline upfront. No hidden charges and no surprises later.",
      icon: "indian-rupee",
    },
    {
      title: "Stay after launch",
      description:
        "Software needs updates, training and care. We plan to be around for the long run, not only until the handover.",
      icon: "headset",
    },
  ],
} as const;

export const COMPANY_NOTE = {
  eyebrow: "A note from us",
  message:
    "Rasim Labs exists for one simple belief: good software should make everyday work lighter, not heavier.",
  body:
    "Doctors, shop owners, teachers and small business teams lose hours every week to paperwork that a good tool can handle in minutes. We are building those tools one industry at a time, and we plan to stay with you long after launch.",
  signoff: "The Rasim Labs team",
};

/**
 * TODO: Add real client testimonials here once you have permission to publish them.
 * Each entry needs: quote, name, role, organisation.
 * Leave this array empty until you have real testimonials; do not add made-up names or companies.
 */
export const TESTIMONIALS: Testimonial[] = [];

export const FAQS: FaqItem[] = [
  {
    question: "How much does it cost?",
    answer:
      "Cost depends on the solution and the features you need. We share a clear, written quote before any work begins, so you know the full cost upfront.",
  },
  {
    question: "How long does it take to build?",
    answer:
      "A simple product can be ready in a few weeks, while larger features take longer. We agree on a timeline together during the Understand and Design steps.",
  },
  {
    question: "What support do you offer after launch?",
    answer:
      "We train your team, help you with setup and stay available for questions and updates after launch. Support is part of how we work, not an extra.",
  },
  {
    question: "How is my data kept secure?",
    answer:
      "We protect data with encryption in transit, controlled access for each user and regular backups. We only collect the information the software needs to work.",
  },
  {
    question: "Can I try a product before I buy?",
    answer:
      "Yes. Once the product for your industry is ready, we will walk you through a live demo and answer your questions before you decide.",
  },
  {
    question: "Do I need technical knowledge to use your tools?",
    answer:
      "No. Our tools are designed to be simple to use. We train your staff and provide easy-to-follow guides.",
  },
];

export const CTA_BANNER = {
  title: "Let's build software that makes your work easier.",
  description: "Tell us about your work and we will suggest the simplest way to get started.",
  cta: { label: "Get a Free Consultation", href: "/#contact" },
};

export const CONTACT_INTRO = {
  eyebrow: "Contact us",
  title: "Get a free consultation",
  description: "Share a few details about your business and our team will get back to you.",
};

export const BUSINESS_TYPE_VALUES = [
  "healthcare",
  "business",
  "education",
  "retail",
  "startup",
  "hospitality",
  "other",
] as const;

export type BusinessTypeValue = (typeof BUSINESS_TYPE_VALUES)[number];

export const BUSINESS_TYPE_LABELS: Record<BusinessTypeValue, string> = {
  healthcare: "Healthcare (doctor or clinic)",
  business: "Business (small or medium)",
  education: "Education (school or coaching)",
  retail: "Retail or e-commerce",
  startup: "Startup",
  hospitality: "Hospitality (restaurant or hotel)",
  other: "Other",
};

export const FOOTER = {
  about:
    "Rasim Labs builds simple, secure software for healthcare, business, education, retail and hospitality. Proudly Indian, built for businesses everywhere.",
  /** TODO: Replace the "#" links with your real social profile URLs. */
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};



export const VISION_MISSION = {
  eyebrow: "Our purpose",
  title: "Why we exist",
  vision: "Software that makes everyday work simpler for doctors, businesses, schools and startups, everywhere.",
  mission: "Build affordable, secure and easy-to-use software across every field, and support it for the long run.",
  values: [
    {
      title: "Simplicity",
      description: "We build tools people can use on day one, without a long manual.",
      icon: "sparkles",
    },
    {
      title: "Trust",
      description: "We are open about pricing, timelines and how we handle your data.",
      icon: "shield-check",
    },
    {
      title: "Affordability",
      description: "Good software should be within reach of a small clinic or a new startup.",
      icon: "indian-rupee",
    },
    {
      title: "Long-term support",
      description: "We stay with you after launch, not just until the handover.",
      icon: "headset",
    },
  ] satisfies IconPoint[],
};

export const ABOUT = {
  eyebrow: "About us",
  title: "A software company built for everyday work",
  description:
    "Rasim Labs is an Indian software company, proud of where we come from. We build tools across healthcare, business, education, retail and hospitality, so people can spend less time on paperwork and more time on their work.",
};

export const LEGAL_LAST_UPDATED = "9 December 2026";

export const LEGAL_DRAFT_NOTICE =
  "This page is a draft and must be reviewed by a qualified lawyer before it is published. Replace the TODO items before launch.";

export const PRIVACY_POLICY = {
  title: "Privacy Policy",
  description: "How Rasim Labs collects, uses and protects personal information on this website.",
  sections: [
    {
      heading: "Who we are",
      body: [
        "This website is operated by Rasim Labs (“we” or “us”). For privacy questions, write to hello@rasimlabs.com.",
      ],
    },
    {
      heading: "What we collect",
      body: [
        "When you send an enquiry through our contact form, we collect your name, email address, phone number, business type and the message you write.",
        "This website does not take payments and does not ask for bank or card details.",
      ],
    },
    {
      heading: "Why we collect it",
      body: [
        "We use your details to reply to your enquiry and to arrange a consultation with you.",
        "We will not use them for marketing unless you have agreed to it.",
      ],
    },
    {
      heading: "Cookies and local storage",
      body: [
        "This website does not use tracking or advertising cookies. It saves your light or dark theme choice in your browser’s local storage so the page can show your preference. You can clear it at any time from your browser settings.",
      ],
    },
    {
      heading: "Sharing your information",
      body: [
        "We do not sell personal information. We share it only with service providers that help us handle enquiries, and where the law requires it.",
        "TODO: List the service providers you use (for example, your email provider) before launch.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep enquiries only as long as needed to respond to you and keep basic business records.",
        "TODO: Confirm where enquiries are stored and the retention period before launch.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "Under the Digital Personal Data Protection Act, 2023, you can ask what personal data we hold about you, ask us to correct or erase it, and withdraw your consent. Write to us at hello@rasimlabs.com to do so.",
      ],
    },
    {
      heading: "Grievances",
      body: [
        "If you have a concern about how we handle your data, contact us at hello@rasimlabs.com.",
        "TODO: Add the name and contact details of the Grievance Officer, as required by law, before launch.",
      ],
    },
    {
      heading: "Changes to this policy",
      body: [
        "We may update this policy from time to time. The date at the top of this page shows the latest version.",
      ],
    },
  ] satisfies LegalSection[],
};

export const TERMS_OF_USE = {
  title: "Terms of Use",
  description: "The terms that apply when you use the Rasim Labs website.",
  sections: [
    {
      heading: "Accepting these terms",
      body: ["By using this website, you agree to these terms. If you do not agree, please do not use the website."],
    },
    {
      heading: "About this website",
      body: [
        "The information here is for general information about Rasim Labs and our services. We may change or remove content without notice.",
      ],
    },
    {
      heading: "Enquiries and quotes",
      body: [
        "Sending an enquiry through the contact form does not create a contract. Any project, price or timeline is agreed separately in writing.",
      ],
    },
    {
      heading: "Intellectual property",
      body: [
        "The text, design, logos and code on this website belong to Rasim Labs or its licensors. Do not copy them without our written permission.",
      ],
    },
    {
      heading: "Links to other websites",
      body: [
        "This website links to our business websites and to other sites for your convenience. We are not responsible for the content of other websites.",
      ],
    },
    {
      heading: "Limitation of liability",
      body: [
        "To the extent permitted by law, Rasim Labs is not liable for indirect losses that arise from using this website.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "These terms are governed by the laws of India. The courts at TODO: city, India, will have jurisdiction. Replace this before launch.",
      ],
    },
  ] satisfies LegalSection[],
};
