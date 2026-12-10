"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClinicCardMockup } from "@/components/clinic-card-mockup";
import { Reveal } from "@/components/reveal";
import { DOMAINS } from "@/data/content";
import { ICONS } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function IndustryExplorer() {
  const [activeId, setActiveId] = useState(DOMAINS[0].id);
  const active = DOMAINS.find((domain) => domain.id === activeId) ?? DOMAINS[0];
  const ActiveIcon = ICONS[active.icon];
  const products = active.products ?? [];

  return (
    <section id="industries-explore" className="overflow-hidden bg-muted/50 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <Badge>Explore by industry</Badge>
          <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-[-0.01em] text-foreground sm:text-4xl">
            Pick your industry to see what we build for it.
          </h2>
        </div>

        <div role="tablist" aria-label="Industries" className="mt-10 flex flex-wrap justify-center gap-2">
          {DOMAINS.map((domain) => {
            const Icon = ICONS[domain.icon];
            const selected = domain.id === active.id;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(domain.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {domain.title}
              </button>
            );
          })}
        </div>

        <div key={active.id} className="mt-12 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
                <ActiveIcon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-2xl font-semibold tracking-[-0.01em] text-foreground">{active.title}</p>
                <p className="text-sm font-medium text-muted-foreground">
                  {active.status === "live" ? "Live" : "Launching soon"}
                </p>
              </div>
            </div>

            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{active.description}</p>

            <ul className="grid gap-3">
              {active.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {products.length > 0 ? (
              <div className="grid gap-4">
                {products.map((product) => (
                  <div key={product.name} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <Badge variant="outline">Our product</Badge>
                      {product.brand && <span className="text-sm font-medium text-muted-foreground">{product.brand}</span>}
                    </div>
                    <p className="mt-4 text-2xl font-semibold tracking-[-0.01em] text-foreground">{product.name}</p>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">{product.description}</p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      {product.links.map((link, index) => (
                        <Button key={link.href} asChild size="lg" variant={index === 0 ? "default" : "outline"}>
                          <a href={link.href} target="_blank" rel="noopener noreferrer">
                            {link.label}
                            {index === 0 && <ArrowRight aria-hidden="true" />}
                          </a>
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-background p-6">
                <p className="font-semibold text-foreground">Launching soon</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  We are building tools for {active.title.toLowerCase()}. Share your needs and we will keep you posted.
                </p>
                <Button asChild variant="outline" className="mt-5">
                  <Link href="/#contact">
                    Talk to us
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            {active.id === "healthcare" ? (
              <ClinicCardMockup />
            ) : (
              <div className="flex min-h-72 items-center justify-center rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                <div className="flex flex-col items-center gap-4">
                  <span className="flex size-16 items-center justify-center rounded-2xl bg-accent text-primary">
                    <ActiveIcon className="size-8" aria-hidden="true" />
                  </span>
                  <p className="text-lg font-semibold text-foreground">{active.title}</p>
                  <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{active.description}</p>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
