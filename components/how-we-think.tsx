import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { HOW_WE_THINK } from "@/data/content";
import { ICONS } from "@/lib/icons";

export function HowWeThink() {
  return (
    <section id="how-we-think" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={HOW_WE_THINK.eyebrow} title={HOW_WE_THINK.title} description={HOW_WE_THINK.description} />

        <ol className="mt-16 divide-y divide-border border-y border-border">
          {HOW_WE_THINK.points.map((point, index) => {
            const Icon = ICONS[point.icon];
            return (
              <li key={point.title}>
                <Reveal delay={index * 0.05} className="grid gap-4 py-8 sm:py-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-sm tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="text-xl font-semibold tracking-[-0.01em] text-foreground sm:text-2xl">{point.title}</h3>
                  </div>
                  <div className="flex items-start gap-4 md:pt-1">
                    <Icon className="mt-1 size-5 shrink-0 text-foreground" aria-hidden="true" />
                    <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{point.description}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
