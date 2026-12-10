import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WHY_US } from "@/data/content";
import { ICONS } from "@/lib/icons";

export function WhyUs() {
  return (
    <section id="why-us" className="bg-muted/50 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={WHY_US.eyebrow} title={WHY_US.title} description={WHY_US.description} />

        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.points.map((point, index) => {
            const Icon = ICONS[point.icon];
            return (
              <li key={point.title} className="bg-background">
                <Reveal delay={(index % 3) * 0.06} className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-muted/60 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-muted text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold tracking-[-0.01em] text-foreground">{point.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{point.description}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
