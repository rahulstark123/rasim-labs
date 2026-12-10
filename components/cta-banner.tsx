import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { CTA_BANNER } from "@/data/content";

export function CtaBanner() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-black px-6 py-16 text-center text-white ring-1 ring-white/10 sm:px-12 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
          <h2 className="text-balance text-4xl font-bold tracking-[-0.02em] sm:text-6xl">{CTA_BANNER.title}</h2>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">{CTA_BANNER.description}</p>
          <Button asChild size="lg" className="h-12 bg-white px-7 text-zinc-950 hover:bg-zinc-200">
            <a href={CTA_BANNER.cta.href}>
              {CTA_BANNER.cta.label}
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
