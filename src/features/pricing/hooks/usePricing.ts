import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useState } from "react";

/**
 * usePricing - 料金プラン選択ロジックカスタムフック
 * Requirements: 4.1, 4.2
 */
export const usePricing = () => {
  const { goToCheckout, goToLanding } = useAppNavigation();
  const [selectedPlan, setSelectedPlan] = useState<
    "monthly" | "lifetime" | null
  >(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    "card" | "paypay" | null
  >(null);

  const handleSelectPlan = (plan: "monthly" | "lifetime") => {
    setSelectedPlan(plan);
  };

  const handleSelectPaymentMethod = (method: "card" | "paypay") => {
    if (selectedPlan) {
      goToCheckout(selectedPlan, method);
      setSelectedPaymentMethod(method);
    }
  };

  const handleBack = () => {
    goToLanding();
  };

  return {
    selectedPlan,
    selectedPaymentMethod,
    handleSelectPlan,
    handleSelectPaymentMethod,
    handleBack,
  };
};
