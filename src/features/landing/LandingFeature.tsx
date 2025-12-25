import { CoreProblemSection } from "./components/CoreProblemSection";
import { CTASection } from "./components/CTASection";
import { FeaturesSection } from "./components/FeaturesSection";
import { FooterSection } from "./components/FooterSection";
import { HeroSection } from "./components/HeroSection";
import { PricingSection } from "./components/PricingSection";
import { ProblemsSection } from "./components/ProblemsSection";
import { ScreenshotsSection } from "./components/ScreenshotsSection";
import { SolutionSection } from "./components/SolutionSection";
import { useLanding } from "./hooks/useLanding";

/**
 * LandingFeature - ランディングページのUI実装
 * Requirements: 2.1, 2.2, 2.3, 2.4
 */
export function LandingFeature() {
  const {
    selectedFeature,
    setSelectedFeature,
    handleLogin,
    handleSignup,
    goToTerms,
    goToPrivacy,
  } = useLanding();

  return (
    <div className="min-h-screen bg-white">
      <HeroSection onLogin={handleLogin} onSignup={handleSignup} />
      <ProblemsSection />
      <CoreProblemSection />
      <SolutionSection />
      <ScreenshotsSection />
      <FeaturesSection
        selectedFeature={selectedFeature}
        setSelectedFeature={setSelectedFeature}
      />
      <PricingSection />
      <CTASection onSignup={handleSignup} />
      <FooterSection onTerms={goToTerms} onPrivacy={goToPrivacy} />
    </div>
  );
}
