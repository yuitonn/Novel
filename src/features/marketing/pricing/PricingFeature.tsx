import {
  FAQ,
  FreeTrialNotice,
  HeroSection,
  PaymentMethods,
  PricingCards,
  PricingHeader,
} from "./components";
import { usePricing } from "./hooks/usePricing";

/**
 * PricingFeature - 料金プラン選択機能コンポーネント
 */
export function PricingFeature() {
  const {
    selectedPlan,
    handleSelectPlan,
    handleSelectPaymentMethod,
    handleBack,
  } = usePricing();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <PricingHeader onBack={handleBack} />

      <div className="container mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
        <HeroSection />
        <PricingCards
          selectedPlan={selectedPlan}
          onSelectPlan={handleSelectPlan}
        />
        {selectedPlan && (
          <PaymentMethods
            selectedPlan={selectedPlan}
            onSelectPaymentMethod={handleSelectPaymentMethod}
          />
        )}
        <FreeTrialNotice />
        <FAQ />
      </div>
    </div>
  );
}
