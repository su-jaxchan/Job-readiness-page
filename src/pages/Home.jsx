import React from "react";
import HeroSection from "../components/landing/HeroSection";
import PainPoints from "../components/landing/PainPoints";
import CourseGrid from "../components/landing/CourseGrid";
import PricingSection from "../components/landing/PricingSection";
import Partners from "../components/landing/Partners";
import SocialProof from "../components/landing/SocialProof";
import Guarantees from "../components/landing/Guarantees";
import FinalCTA from "../components/landing/FinalCTA";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <PainPoints />
      <CourseGrid />
      <PricingSection />
      <Partners />
      <SocialProof />
      <Guarantees />
      <FinalCTA />
      <Footer />
    </div>
  );
}