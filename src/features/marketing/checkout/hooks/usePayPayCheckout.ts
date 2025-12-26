import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useState } from "react";

/**
 * usePayPayCheckout - PayPayチェックアウトロジックカスタムフック
 * Requirements: 5.2, 5.3, 5.4
 */
export const usePayPayCheckout = () => {
  const { getPlan, goToApp, goToPricing } = useAppNavigation();
  const plan = getPlan();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const planDetails = {
    monthly: {
      name: "月額プラン",
      price: 200,
      description: "月額課金",
    },
    lifetime: {
      name: "買い切りプラン",
      price: 3500,
      description: "永久利用",
    },
  };

  const selectedPlan = plan ? planDetails[plan] : null;

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      goToApp();
    }, 2000);
  };

  const isFormValid = phoneNumber.length > 0 && password.length > 0;

  return {
    plan,
    selectedPlan,
    phoneNumber,
    setPhoneNumber,
    password,
    setPassword,
    isProcessing,
    isFormValid,
    handlePayment,
    goToPricing,
  };
};
