import { Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { AI_CREDITS } from "@/data/content";

export function AiCredits() {
  return (
    <section id="built-with-ai" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={AI_CREDITS.eyebrow} title={AI_CREDITS.title} description={AI_CREDITS.description} />

        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {AI_CREDITS.tools.map((tool, index) => (
            <li key={tool.name}>
              <Reveal delay={index * 0.08} className="h-full rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                    <Sparkles className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">{tool.maker}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.01em] text-foreground">{tool.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tool.role}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">{AI_CREDITS.note}</p>
      </div>
    </section>
  );
}
