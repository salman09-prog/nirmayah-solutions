import { MobileBar } from "@/components/layout/MobileBar";

import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { ProtectionMap } from "@/components/ProtectionMap";
import { WhyUs } from "@/components/WhyUs";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { CaseStudies } from "@/components/CaseStudies";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { InspectionForm } from "@/components/InspectionForm";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero />
        <TrustStrip />
        {/* <ProtectionMap /> */}
        <WhyUs />
        <Process />
        <Services />
        <CaseStudies />
        {/* <InspectionForm /> */}
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <MobileBar />
    </div>
  );
}
