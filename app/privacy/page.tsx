import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { PRIVACY_POLICY } from "@/data/content";

export const metadata: Metadata = {
  title: PRIVACY_POLICY.title,
  description: PRIVACY_POLICY.description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage {...PRIVACY_POLICY} />;
}
