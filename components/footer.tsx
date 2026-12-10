import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { DOMAINS, FOOTER, NAV_LINKS } from "@/data/content";
import { SITE } from "@/lib/site";

const linkClass =
  "rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50";

export async function Footer() {
  "use cache";
  cacheLife("days");
  // Cached so the year is fixed at build time and refreshed daily, keeping the page static.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{FOOTER.about}</p>
          <ul className="flex flex-wrap gap-2">
            {FOOTER.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="inline-flex rounded-full border border-border px-3 py-1 text-[0.8125rem] font-medium text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-semibold text-foreground">Quick links</h2>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Industries">
          <h2 className="text-sm font-semibold text-foreground">Industries</h2>
          <ul className="mt-4 space-y-3">
            {DOMAINS.map((domain) => (
              <li key={domain.id}>
                <Link href="/#solutions" className={linkClass}>
                  {domain.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Contact</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={`mailto:${SITE.email}`} className={linkClass}>
                {SITE.email}
              </a>
            </li>
            <li className="text-sm text-muted-foreground">Proudly Indian</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            &copy; {year} {SITE.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/privacy" className={linkClass}>
              Privacy Policy
            </a>
            <a href="/terms" className={linkClass}>
              Terms of Use
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
