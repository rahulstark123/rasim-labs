import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TESTIMONIALS } from "@/data/content";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-muted/50 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Testimonials" title="What our clients say" />

        {TESTIMONIALS.length === 0 ? (
          /*
           * TODO: Placeholder only. Add real testimonials to TESTIMONIALS in data/content.ts;
           * once the array has entries, they render below automatically.
           * Do not add made-up names or companies.
           */
          <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-muted-foreground">Client testimonials will be shared here soon.</p>
          </div>
        ) : (
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <li key={`${testimonial.name}-${index}`}>
                <Reveal delay={index * 0.06} className="h-full">
                  <Card className="flex h-full flex-col gap-6 p-6">
                    <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                    <figcaption className="text-sm">
                      <span className="block font-semibold text-foreground">{testimonial.name}</span>
                      <span className="block text-muted-foreground">
                        {testimonial.role}, {testimonial.organisation}
                      </span>
                    </figcaption>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
