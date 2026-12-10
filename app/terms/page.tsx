import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { TERMS_OF_USE } from "@/data/content";

export const metadata: Metadata = {
  title: TERMS_OF_USE.title,
  description: TERMS_OF_USE.description,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage {...TERMS_OF_USE} />;
}
