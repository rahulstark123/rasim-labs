import { ArrowRight, Check, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { DOMAINS, SOLUTIONS_INTRO } from "@/data/content";
import { ICONS } from "@/lib/icons";

export function Solutions() {
  return (
    <section id="solutions" className="py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6">
          <SectionHeading
            eyebrow={SOLUTIONS_INTRO.eyebrow}
            title={SOLUTIONS_INTRO.title}
            description={SOLUTIONS_INTRO.description}
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm font-medium text-foreground">
            <Clock className="size-4" aria-hidden="true" />
            {SOLUTIONS_INTRO.status}
          </span>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((domain, index) => {
            const Icon = ICONS[domain.icon];
            return (
              <Reveal key={domain.id} delay={index * 0.05} className="h-full">
                <Card className="flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      {domain.status === "live" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[0.8125rem] font-medium text-primary-foreground">
                          <span className="size-1.5 rounded-full bg-primary-foreground" aria-hidden="true" />
                          Live
                        </span>
                      ) : (
                        <span className="rounded-full bg-muted px-2.5 py-1 text-[0.8125rem] font-medium text-muted-foreground">
                          Launching soon
                        </span>
                      )}
                    </div>
                    <CardTitle className="mt-4">{domain.title}</CardTitle>
                    <CardDescription>{domain.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2.5 text-sm text-foreground">
                      {domain.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {domain.status === "live" && domain.liveHref && (
                      <a
                        href={domain.liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
                      >
                        Open {domain.products?.[0]?.name ?? "product"}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
