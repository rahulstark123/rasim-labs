import { Reveal } from "@/components/reveal";
import { COMPANY_NOTE } from "@/data/content";

export function CompanyNote() {
  return (
    <section id="note" className="py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">{COMPANY_NOTE.eyebrow}</p>
          <p className="mt-8 text-balance text-3xl font-semibold leading-tight tracking-[-0.01em] text-foreground sm:text-5xl">
            &ldquo;{COMPANY_NOTE.message}&rdquo;
          </p>
          <div className="mt-10 h-px w-16 bg-border" aria-hidden="true" />
          <p className="mt-8 text-pretty text-lg leading-relaxed text-muted-foreground">{COMPANY_NOTE.body}</p>
          <p className="mt-6 font-medium text-foreground">&mdash; {COMPANY_NOTE.signoff}</p>
        </Reveal>
      </div>
    </section>
  );
}
