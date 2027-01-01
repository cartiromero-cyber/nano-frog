import Script from "next/script";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhatIsElytraShield from "@/components/WhatIsElytraShield";
import ProblemSection from "@/components/ProblemSection";
import ElytraShieldDifference from "@/components/ElytraShieldDifference";
import SavingsSection from "@/components/SavingsSection";
import QualifySection from "@/components/QualifySection";
import WhyElytraShield from "@/components/WhyElytraShield";
import HowItWorks from "@/components/HowItWorks";
import RoofHealthScore from "@/components/RoofHealthScore";
import PreservationDifference from "@/components/PreservationDifference";
import LearningCenterPreview from "@/components/LearningCenterPreview";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import MobileCTABar from "@/components/MobileCTABar";

const title = "Roof Repair & Preservation in Middle Georgia | Elytra Shield";
const description = "Get a free roof assessment in Middle Georgia. Get photos and written guidance about leaks, insurance estimates and replacement quotes. Combined repair and preservation for eligible roofs.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <ProblemSection />
      <ElytraShieldDifference />
      <WhatIsElytraShield />
      <RoofHealthScore />
      <SavingsSection />
      <QualifySection />
      <WhyElytraShield />
      <HowItWorks />
      <PreservationDifference />
      <LearningCenterPreview />
      <CTASection />
      <Footer />
      <MobileCTABar />
      {/* Approved homepage animations/interactions (identical to original), homepage only */}
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
