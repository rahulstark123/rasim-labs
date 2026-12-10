import { Reveal } from "@/components/reveal";
import { NAME_MEANING } from "@/data/content";

export function NameMeaning() {
  return (
    <section id="name" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-20">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{NAME_MEANING.eyebrow}</p>
              <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-5xl">
                {NAME_MEANING.title}
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-pretty text-lg leading-[1.7] text-muted-foreground">{NAME_MEANING.body}</p>
              <p className="text-pretty text-xl font-medium leading-snug text-foreground">{NAME_MEANING.closing}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
