import "./seven.css";
import Script from "next/script";
import GoogleTag from "@/components/GoogleTag";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import ElytraShieldDifference from "@/components/ElytraShieldDifference";
import HowItWorks from "@/components/HowItWorks";
import RoofHealthScore from "@/components/RoofHealthScore";
import LearningCenterPreview from "@/components/LearningCenterPreview";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import MobileCTABar from "@/components/MobileCTABar";

const title = "Roof Repair & Preservation in Middle Georgia | Elytra Shield";
const description = "Get a free roof assessment in Middle Georgia. Get photos and written guidance about leaks, insurance estimates and replacement quotes. Learn when repair or preservation may make sense.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
};

export default function HomePage() {
  return (
    <>
      <GoogleTag />
      <Header />
      <main className="seven">
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <ElytraShieldDifference />
      <RoofHealthScore />
      <LearningCenterPreview />
      <CTASection />
      </main>
      <Footer home />
      <MobileCTABar home />
      <Script src="/home-motion.js" strategy="afterInteractive" />
    </>
  );
}
