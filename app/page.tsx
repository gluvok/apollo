import { AuditSlip } from "@/components/landing/audit-slip";
import { ComparisonDiff } from "@/components/landing/comparison-diff";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { PilotSection } from "@/components/landing/pilot-section";
import { RetrofitTrail } from "@/components/landing/retrofit-trail";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { StructuredData } from "@/components/landing/structured-data";
import { YardCapabilities } from "@/components/landing/yard-capabilities";

export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main id="main-content" className="notebook-grid flex flex-col">
        <HeroSection />
        <ComparisonDiff />
        <AuditSlip />
        <RetrofitTrail />
        <YardCapabilities />
        <PilotSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
