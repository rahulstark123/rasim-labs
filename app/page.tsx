import { Hero } from "@/components/hero";
import { Solutions } from "@/components/solutions";
import { VisionMission } from "@/components/vision-mission";
import { HealthcareSpotlight } from "@/components/healthcare-spotlight";
import { HowWeWork } from "@/components/how-we-work";
import { WhyUs } from "@/components/why-us";
import { CompanyNote } from "@/components/company-note";
import { NameMeaning } from "@/components/name-meaning";
import { HowWeThink } from "@/components/how-we-think";
import { Faq } from "@/components/faq";
import { CtaBanner } from "@/components/cta-banner";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <>
      <Hero />
      <Solutions />
      <VisionMission />
      <HealthcareSpotlight />
      <HowWeWork />
      <WhyUs />
      <CompanyNote />
      <NameMeaning />
      <HowWeThink />
      <Faq />
      <CtaBanner />
      <ContactSection />
    </>
  );
}
