# Rasim Labs Landing Page

The marketing landing page for Rasim Labs, built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion and lucide-react.

Tagline: **Software that eases your everyday work.**

## Tech stack

- Next.js (App Router) and TypeScript
- Tailwind CSS v4 with shadcn/ui components (`components/ui`)
- Framer Motion for subtle scroll fades
- lucide-react icons
- `next/font` with Inter
- react-hook-form and zod for the contact form, with a `/api/contact` route handler

## Setup

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Other commands:

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # ESLint
```

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL`.

## Project structure

```
app/
  layout.tsx            Metadata, fonts, theme script, JSON-LD, shared header and footer
  page.tsx              Homepage sections, in order
  about/, privacy/, terms/  Inner pages
  globals.css           Brand colours (light and dark) and base styles
  icon.svg              Favicon (logo mark placeholder)
  opengraph-image.tsx   Social share image, generated at build time
  sitemap.ts            /sitemap.xml
  robots.ts             /robots.txt
  api/contact/route.ts  Contact form endpoint (currently logs the enquiry)
components/             One file per page section, plus navbar, footer, logo, theme toggle
components/ui/          shadcn/ui components
data/content.ts         ALL editable copy: domains, features, FAQs, steps, testimonials, etc.
lib/                    Utilities, site settings (SITE, domainUrl), types, icon map, contact validation
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Group homepage: hero, our businesses, vision and mission, services, FAQ, contact |
| `/about` | Company details, our businesses, vision and mission, how we work |
| `/privacy` | Privacy Policy (draft, see below) |
| `/terms` | Terms of Use (draft, see below) |

The Privacy Policy and Terms of Use are drafts written for a small Indian software company. Have a qualified lawyer review them and replace every `TODO` in `data/content.ts` before launch. A visible notice on both pages says they are drafts; remove it once they are approved (`LEGAL_DRAFT_NOTICE`).

## How to edit content

Almost all text is in **`data/content.ts`**. Edit the copy there and the page updates; you do not need to touch components.

- **Domains and features**: `DOMAINS`
- **Hero text and buttons**: `HERO`
- **Healthcare spotlight**: `HEALTHCARE`
- **How we work (4 steps)**: `HOW_WE_WORK`
- **Why Rasim Labs (6 points)**: `WHY_US`
- **Tech we use**: `TECH_STACK`
- **Vision and mission, values**: `VISION_MISSION`
- **About page**: `ABOUT`
- **Testimonials**: `TESTIMONIALS` (empty for now; see below)
- **Privacy Policy and Terms of Use**: `PRIVACY_POLICY`, `TERMS_OF_USE`, `LEGAL_LAST_UPDATED`
- **FAQs**: `FAQS`
- **Contact form business types**: `BUSINESS_TYPE_VALUES` and `BUSINESS_TYPE_LABELS`
- **Footer**: `FOOTER` (about text and social links)

Site-wide values such as the company name, contact email and description are in **`lib/site.ts`**.

### Adding testimonials

Testimonials are intentionally empty. When you have written permission from a client, add an entry to `TESTIMONIALS` in `data/content.ts`:

```ts
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The exact words your client approved.",
    name: "Client's name",
    role: "Their role",
    organisation: "Their clinic or business",
  },
];
```

The section appears automatically once the array has entries. Do not use made-up names or companies.

### Changing the logo

- Header and footer logo: `components/logo.tsx` (an inline SVG with a circular mark and the "Rasim Labs" wordmark).
- Favicon: `app/icon.svg`. Replace it with your mark. You can also add `app/apple-icon.png` (180 x 180) for iOS.

### Subdomains for each domain

Each domain card links to `https://<subdomain>.rasimlabs.com`, built by `domainUrl()` in `lib/site.ts`. The subdomain is set per domain in `DOMAINS` (`subdomain` field). Change these values if your subdomain names change.

### Contact form and email

The form validates input on the client (react-hook-form + zod) and again on the server (`/api/contact`). Right now the server only logs the enquiry.

To send emails, for example with [Resend](https://resend.com):

1. Install the SDK: `npm install resend`
2. Add `RESEND_API_KEY` to `.env.local` and to the Vercel project settings.
3. In `app/api/contact/route.ts`, replace the `console.log` (look for the `TODO`) with a call to Resend that sends the enquiry to `hello@rasimlabs.com`.

## Deploy on Vercel

1. Push this project to a GitHub (or GitLab / Bitbucket) repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository, and keep the default settings. Vercel detects Next.js automatically.
3. In **Settings > Environment Variables**, add `NEXT_PUBLIC_SITE_URL` = `https://rasimlabs.com` (and `RESEND_API_KEY` once you set up email).
4. Click **Deploy**.

## Connect the domain rasimlabs.com

1. In the Vercel project, open **Settings > Domains**, add `rasimlabs.com`, and also add `www.rasimlabs.com` (and redirect one to the other as Vercel suggests).
2. Vercel shows the DNS records to add. At your domain registrar (or DNS provider), add:
   - For the apex domain `rasimlabs.com`: an **A** record pointing to `76.76.21.21`
   - For `www`: a **CNAME** record pointing to `cname.vercel-dns.com`
   (Check the values Vercel shows you, as they can change.)
3. Wait for DNS to propagate and for Vercel to issue the SSL certificate. The status turns green in Vercel.
4. Confirm `NEXT_PUBLIC_SITE_URL` is `https://rasimlabs.com`, then redeploy so the sitemap, canonical links and Open Graph URLs use the live domain.

For the future subdomains (`healthcare.rasimlabs.com`, `business.rasimlabs.com`, `education.rasimlabs.com`, and so on), add each one in Vercel's Domains settings, or in whichever project serves it, and point DNS at it in the same way.

## SEO

- Metadata (title, description, keywords, Open Graph, Twitter card) is set in `app/layout.tsx`.
- `app/sitemap.ts` lists every public page (add new routes there). `app/robots.ts` generates robots.txt.
- A JSON-LD Organization schema is included in `app/layout.tsx`, from `organizationJsonLd` in `lib/site.ts`.
- TODO: add real social profile URLs to `sameAs` in `lib/site.ts`.

## Accessibility and performance

- Semantic landmarks, skip link, labelled form fields and error messages, keyboard-accessible menus and accordion.
- Respects the reduced-motion setting for animations.
- Light and dark mode with a toggle; the saved choice is applied before first paint.
- Fonts are loaded with `next/font`, and there are no large images. Animations use Framer Motion's lazy feature set.
