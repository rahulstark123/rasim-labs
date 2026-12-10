import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { HOW_WE_WORK } from "@/data/content";
import { ICONS } from "@/lib/icons";

export function HowWeWork() {
  return (
    <section id="how-we-work" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={HOW_WE_WORK.eyebrow} title={HOW_WE_WORK.title} description={HOW_WE_WORK.description} />

        <div className="relative mt-16">
          {/* Timeline line: vertical on mobile, horizontal on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-6 w-px bg-border md:top-6 md:bottom-auto md:left-[12.5%] md:h-px md:w-[75%]"
          />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {HOW_WE_WORK.steps.map((step, index) => {
              const Icon = ICONS[step.icon];
              return (
                <li key={step.title}>
                  <Reveal delay={index * 0.08} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                    <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-background bg-primary text-sm font-semibold text-primary-foreground shadow-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="space-y-2 md:mt-6">
                      <div className="flex items-center gap-2 md:justify-center">
                        <Icon className="size-4 text-primary" aria-hidden="true" />
                        <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
