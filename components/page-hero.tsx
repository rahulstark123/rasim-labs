import { Badge } from "@/components/ui/badge";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

/** Top banner for inner pages (About, Privacy, Terms). */
export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-zinc-100 via-background to-background dark:from-zinc-900/60"
      />
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-5 px-4 py-16 sm:px-6 md:py-24">
        <Badge variant="outline">{eyebrow}</Badge>
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-[-0.01em] text-foreground sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
