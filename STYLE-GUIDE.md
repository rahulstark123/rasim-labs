# Rasim Labs: Style Guide

Use this file to match another project to the Rasim Labs look. Share it with a designer, a developer, or another AI chat.

## 1. Brand feel

- Black and white, minimal, premium, trustworthy.
- Calm and clear. No loud colours, no gradients on buttons, no emoji in UI.
- Honest copy. Never invent testimonials, client names, numbers, or claims.

## 2. Colours

Use these as CSS variables. Light mode is the default. Dark mode is the same structure with inverted values.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--background` | `#ffffff` | `#000000` | Page background |
| `--foreground` | `#0a0a0a` | `#fafafa` | Main text |
| `--primary` | `#0a0a0a` | `#fafafa` | Primary buttons, key accents |
| `--primary-foreground` | `#ffffff` | `#0a0a0a` | Text on primary |
| `--card` | `#ffffff` | `#09090b` | Cards |
| `--secondary` / `--muted` / `--accent` | `#f4f4f5` | `#18181b` | Soft fills, pills, icon boxes |
| `--muted-foreground` | `#44444d` | `#b4b4bd` | Body secondary text |
| `--silver` | `#d4d4d8` | `#3f3f46` | Subtle decorative lines |
| `--border` / `--input` | `#e4e4e7` | `#27272a` | Borders, grid lines |
| `--ring` | `#0a0a0a` | `#fafafa` | Focus ring |
| `--radius` | `0.875rem` | same | Base corner radius |

Extra colours used on dark sections:
- Section background: `#000000` with a faint white glow (`bg-white/5 blur-3xl`).
- Eyebrow text on dark: `text-zinc-400`.
- Card border on dark: `border-white/10`.
- Grey accent in the logo: `#71717A` or `text-muted-foreground`.

Rule: only black, white, and greys. No brand colour.

## 3. Typography

**Fonts**
- Body and headings: **Instrument Sans** (Google Fonts).
- Numbers and labels like `01`, `02`: **JetBrains Mono**.

```tsx
// app/layout.tsx
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";

const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
```

```css
/* app/globals.css, inside @theme inline */
--font-sans: var(--font-instrument);
--font-mono: var(--font-jetbrains);
```

**Base body**
- Weight `450`, antialiased, `text-wrap: balance` on headings.

**Type scale**

| Role | Classes |
|---|---|
| Hero H1 | `text-5xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-7xl lg:text-[5.5rem]` |
| Section H2 | `text-3xl font-semibold tracking-[-0.01em] sm:text-5xl` (large: `text-4xl font-bold sm:text-6xl`) |
| Card H3 | `text-xl font-semibold tracking-[-0.01em]` |
| Lead paragraph | `text-lg leading-relaxed text-muted-foreground sm:text-xl` |
| Body | `text-base leading-relaxed text-muted-foreground` |
| Eyebrow label | `text-sm font-medium uppercase tracking-widest text-muted-foreground` |
| Small caption | `text-sm text-muted-foreground` |

**Gradient text** (used on one accent phrase in the hero):
- Light: `linear-gradient(180deg, #0a0a0a 0%, #52525b 100%)`
- Dark: `linear-gradient(180deg, #ffffff 0%, #71717a 100%)`

## 4. Layout and spacing

- Container: `mx-auto max-w-6xl px-4 sm:px-6` (narrow text blocks use `max-w-4xl`).
- Section padding: `py-28 sm:py-36`.
- Gap between heading and content: `mt-12` to `mt-16`.
- Grid: 1 column on mobile, 2 or 3 or 4 columns on larger screens.
- Use hairlines (`border-border`, `divide-y`) more than heavy boxes.

## 5. Components

**Buttons**
- Primary: `bg-primary text-primary-foreground`, `h-12 rounded-full px-7 shadow-xl shadow-black/15`. Hover arrow can move right.
- Secondary: `variant="outline"`, `h-12 rounded-full bg-background/70 px-7 backdrop-blur`.
- Base button shape is `rounded-lg`, `text-sm font-medium`. Use `rounded-full` on hero CTAs.

**Pills and badges**
- `inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur`
- Optional live dot: a small round span with `animate-ping` on top of a solid dot.

**Cards**
- `rounded-2xl border border-border bg-card p-6 shadow-sm`
- Hover: `hover:-translate-y-1 hover:shadow-lg transition-all duration-300`
- Featured card: `bg-black text-white border-white/10 shadow-xl`

**Icon boxes**
- `size-11 rounded-xl bg-muted ring-1 ring-border` with a `size-5` lucide icon.

**Navigation**
- Sticky top bar, backdrop blur, logo on the left, links in the middle, theme toggle and one primary CTA on the right.

**Logo**
- Blueprint mark: 4 drafting bars on a 100×100 grid. Geometry is in `lib/brand-mark.ts`.
- Draw with `fill="currentColor"` so it follows the theme.
- Wordmark: "Rasim Labs", `text-[1.125rem] font-bold`.

**Decorative background**
- Grid: `bg-grid` (56px lines in `--border`, masked to fade out).
- Glow: `hero-mesh` (radial gradient at top).

## 6. Motion

- Reveal on scroll: fade and rise 12–24px, 0.6s ease. Stagger items by about 0.05–0.08s.
- Hover transitions: 200–300ms.
- Respect `prefers-reduced-motion`.

## 7. Icons

- Use **lucide-react**. Size `size-4` in buttons, `size-5` in cards, `size-6` for large feature icons.
- Stroke only, no filled icons.

## 8. Dark mode

- Class-based: `.dark` on `<html>`.
- Set by a small script before first paint, from `localStorage` or the system setting.
- Every colour uses a token, so no extra work is needed in components.

## 9. Writing style

- Short sentences. Plain English.
- Calm, direct tone. Speak to the reader as "you".
- Headlines state the benefit, for example "Software that eases your everyday work."
- Eyebrow labels are two or three words, for example "Our purpose", "How we work".
- Don't use jargon, exclamation marks, or hype.

## 10. Do and don't

Do:
- Keep to black, white, and greys.
- Use one accent phrase with gradient text per hero.
- Leave empty states honest ("Launching soon"), not fake content.

Don't:
- Add fake testimonials, names, logos of clients, or invented statistics.
- Use stock photos of people as decoration.
- Use bright brand colours, rainbow gradients, or heavy shadows.
- Use more than two font families.

## 11. Quick copy-paste for another project

```css
:root {
  --background: #ffffff;
  --foreground: #0a0a0a;
  --primary: #0a0a0a;
  --primary-foreground: #ffffff;
  --muted: #f4f4f5;
  --muted-foreground: #44444d;
  --border: #e4e4e7;
  --radius: 0.875rem;
}
.dark {
  --background: #000000;
  --foreground: #fafafa;
  --primary: #fafafa;
  --primary-foreground: #0a0a0a;
  --muted: #18181b;
  --muted-foreground: #b4b4bd;
  --border: #27272a;
}
```

Font: Instrument Sans (text and headings) and JetBrains Mono (numbers). Icons: lucide-react. Framework: Next.js with Tailwind CSS.
