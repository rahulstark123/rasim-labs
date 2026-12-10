import { PageHero } from "@/components/page-hero";
import { LEGAL_DRAFT_NOTICE, LEGAL_LAST_UPDATED } from "@/data/content";
import type { LegalSection } from "@/lib/types";

type LegalPageProps = {
  title: string;
  description: string;
  sections: LegalSection[];
};

/** Shared layout for Privacy Policy and Terms of Use. */
export function LegalPage({ title, description, sections }: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={description} />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p role="note" className="rounded-xl border border-border bg-muted p-4 text-sm text-foreground">
            {LEGAL_DRAFT_NOTICE}
          </p>
          <p className="mt-6 text-sm text-muted-foreground">Last updated: {LEGAL_LAST_UPDATED}</p>

          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <article key={section.heading}>
                <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                  {section.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
