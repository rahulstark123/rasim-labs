import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { HowWeWork } from "@/components/how-we-work";
import { PageHero } from "@/components/page-hero";
import { Solutions } from "@/components/solutions";
import { VisionMission } from "@/components/vision-mission";
import { ABOUT } from "@/data/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: ABOUT.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={ABOUT.eyebrow} title={ABOUT.title} description={ABOUT.description} />

      <section className="py-16 sm:py-20" aria-labelledby="company-details">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 id="company-details" className="text-xl font-semibold text-foreground">
            Company details
          </h2>
          {/* TODO: Add the registered office address and CIN before launch. */}
          <dl className="mt-6 grid gap-4 rounded-2xl border border-border bg-card p-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Legal name</dt>
              <dd className="mt-1 font-medium text-foreground">{SITE.legalName}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Country</dt>
              <dd className="mt-1 font-medium text-foreground">India</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${SITE.email}`} className="font-medium text-primary hover:underline">
                  {SITE.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Solutions />
      <VisionMission />
      <HowWeWork />
      <CtaBanner />
    </>
  );
}
