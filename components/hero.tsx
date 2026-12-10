import { ArrowRight } from "lucide-react";
import { AmbientMusic } from "@/components/ambient-music";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { DOMAINS, HERO } from "@/data/content";
import { ICONS } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hero-mesh" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60" />
      <AmbientMusic />

      <div className="mx-auto max-w-6xl px-4 pt-24 pb-14 text-center sm:px-6 md:pt-32 md:pb-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-foreground/40" />
            <span className="relative inline-flex size-2 rounded-full bg-foreground" />
          </span>
          {HERO.eyebrow}
        </span>

        <h1 className="mx-auto mt-8 max-w-4xl text-balance text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-foreground sm:text-7xl lg:text-[5.5rem]">
          {HERO.headline} <span className="text-gradient">{HERO.headlineAccent}</span>
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {HERO.subheadline}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="group h-12 rounded-full px-7 shadow-xl shadow-black/15">
            <a href={HERO.primaryCta.href}>
              {HERO.primaryCta.label}
              <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-background/70 px-7 backdrop-blur">
            <a href={HERO.secondaryCta.href}>{HERO.secondaryCta.label}</a>
          </Button>
        </div>
      </div>

      <Reveal delay={0.1} className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <IndustryGrid />
      </Reveal>
    </section>
  );
}

/** Decorative monochrome grid of the industries we serve. The text repeats the Industries section, so it is hidden from screen readers. */
function IndustryGrid() {
  const [featured, ...others] = DOMAINS;

  return (
    <div aria-hidden="true" className="grid gap-4 md:grid-cols-3">
      <IndustryTile domain={featured} featured />
      {others.map((domain) => (
        <IndustryTile key={domain.id} domain={domain} />
      ))}
    </div>
  );
}

type IndustryTileProps = {
  domain: (typeof DOMAINS)[number];
  featured?: boolean;
};

function IndustryTile({ domain, featured = false }: IndustryTileProps) {
  const Icon = ICONS[domain.icon];

  return (
    <div
      className={cn(
        "group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1",
        featured
          ? "border-white/10 bg-black text-white shadow-xl shadow-black/15 md:col-span-2"
          : "border-border bg-card text-foreground shadow-sm shadow-black/5 hover:shadow-lg hover:shadow-black/10",
      )}
    >
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(255_255_255/0.14),transparent_70%)]"
        />
      )}
      <div className="relative flex items-center justify-between">
        <span
          className={cn(
            "flex size-11 items-center justify-center rounded-xl ring-1",
            featured ? "bg-white/10 ring-white/15" : "bg-muted ring-border",
          )}
        >
          <Icon className="size-5" />
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.8125rem] font-medium",
            featured ? "bg-white/10 text-zinc-300" : "bg-muted text-muted-foreground",
          )}
        >
          <span className={cn("size-1.5 rounded-full", featured ? "bg-zinc-300" : "bg-foreground/40")} />
          {domain.status === "live" ? "Live" : "Launching soon"}
        </span>
      </div>
      <div className="relative mt-8">
        <p className="text-xl font-semibold tracking-[-0.01em]">{domain.title}</p>
        <p className={cn("mt-1 text-sm", featured ? "text-zinc-400" : "text-muted-foreground")}>{domain.features[0]}</p>
      </div>
    </div>
  );
}
