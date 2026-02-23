import { useState, useEffect } from "react";
import Header from "@/components/Header";
import EnhancedHeroSlider from "@/components/EnhancedHeroSlider";

import SkillsSection from "@/components/SkillsSection";

import WhySkyllMakers from "@/components/WhySkyllMakers";
import Testimonials from "@/components/Testimonials";
import GlobalImpact from "@/components/GlobalImpact";
import CareerOutcomes from "@/components/CareerOutcomes";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import SignupDialog from "@/components/SignupDialog";

export default function Home() {
  const [showSignupDialog, setShowSignupDialog] = useState(false);

  useEffect(() => {
    // Show signup dialog after 10 seconds for better UX
    const timer = setTimeout(() => {
      setShowSignupDialog(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <SignupDialog
        isOpen={showSignupDialog}
        onClose={() => setShowSignupDialog(false)}
      />
      <EnhancedHeroSlider />
      <SkillsSection />
      <WhySkyllMakers />
      <Testimonials />
      <GlobalImpact />
      <CareerOutcomes />
      <UpcomingWebinars />
      <FinalCTA />
      <Footer />
    </div>
  );
}
