import { ArrowRight, CalendarCheck, CheckCircle2, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { HEALTHCARE } from "@/data/content";
import { ICONS } from "@/lib/icons";

export function HealthcareSpotlight() {
  return (
    <section id="healthcare" className="overflow-hidden bg-muted/50 py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <Badge>{HEALTHCARE.eyebrow}</Badge>
          <h2 className="text-balance text-3xl font-bold tracking-[-0.01em] text-foreground sm:text-4xl">
            {HEALTHCARE.title}
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {HEALTHCARE.description}
          </p>
          <ul className="grid gap-4">
            {HEALTHCARE.benefits.map((benefit) => {
              const Icon = ICONS[benefit.icon];
              return (
                <li key={benefit.title} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div>
            <Button asChild size="lg">
              <a href={HEALTHCARE.cta.href}>
                {HEALTHCARE.cta.label}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <Reveal delay={0.15}>
          <ClinicCardMockup />
        </Reveal>
      </div>
    </section>
  );
}

/** Decorative doctor-view mockup built with code. */
function ClinicCardMockup() {
  const slots = [
    { time: "10:00 AM", type: "Consultation", status: "Confirmed" },
    { time: "10:30 AM", type: "Follow-up", status: "Reminder sent" },
    { time: "11:15 AM", type: "New patient", status: "Confirmed" },
  ];

  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute -inset-6 hidden rounded-[2rem] bg-linear-to-br sm:block from-zinc-300/50 via-zinc-100/30 to-transparent blur-2xl dark:from-zinc-700/30" />
      <div className="relative space-y-4 rounded-2xl border border-border bg-card p-5 shadow-xl sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[0.8125rem] font-medium text-muted-foreground">Today&apos;s schedule</p>
            <p className="text-lg font-semibold text-foreground">Clinic view</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[0.8125rem] font-medium text-foreground">
            <CheckCircle2 className="size-3.5" />
            Live
          </span>
        </div>

        <ul className="space-y-2.5">
          {slots.map((slot) => (
            <li
              key={slot.time}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <CalendarCheck className="size-4 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">{slot.time}</p>
                  <p className="text-[0.8125rem] font-medium text-muted-foreground">{slot.type}</p>
                </div>
              </div>
              <span className="rounded-full bg-accent px-2.5 py-1 text-[0.8125rem] font-medium text-accent-foreground">
                {slot.status}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-3 rounded-xl border border-dashed border-primary/40 bg-accent/50 p-4">
          <FileText className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-medium text-foreground">Digital record updated</p>
            <p className="text-[0.8125rem] font-medium text-muted-foreground">Prescription saved and ready to print or share.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
