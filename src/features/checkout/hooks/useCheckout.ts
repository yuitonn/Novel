import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useState } from "react";

/**
 * useCheckout - チェックアウトロジックカスタムフック
 * Requirements: 5.1, 5.3, 5.4
 */
export const useCheckout = () => {
  const { getPlan, goToApp, goToPricing, goToTerms, goToPrivacy } =
    useAppNavigation();
  const plan = getPlan();

  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const plans = {
    monthly: {
      name: "月額プラン",
      price: "¥200",
      period: "/月",
      description: "いつでも解約可能",
      trialText: "2ヶ月無料、その後¥200/月",
    },
    lifetime: {
      name: "買い切りプラン",
      price: "¥3,500",
      period: "",
      description: "永久ライセンス",
      trialText: "2ヶ月無料、その後¥3,500の一括払い",
    },
  };

  const currentPlan = plan ? plans[plan] : null;

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\s/g, "");
    const formatted = numbers.match(/.{1,4}/g)?.join(" ") || numbers;
    return formatted.slice(0, 19);
  };

  const formatExpiryDate = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length >= 2) {
      return numbers.slice(0, 2) + "/" + numbers.slice(2, 4);
    }
    return numbers;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Processing payment with Stripe...", {
      plan,
      email,
      cardNumber: cardNumber.replace(/\s/g, "").slice(-4),
    });
    goToApp();
  };

  const isFormValid =
    cardNumber.replace(/\s/g, "").length === 16 &&
    expiryDate.length === 5 &&
    cvc.length >= 3 &&
    cardholderName.length > 0 &&
    email.includes("@");

  return {
    plan,
    currentPlan,
    cardNumber,
    setCardNumber: (v: string) => setCardNumber(formatCardNumber(v)),
    expiryDate,
    setExpiryDate: (v: string) => setExpiryDate(formatExpiryDate(v)),
    cvc,
    setCvc: (v: string) => setCvc(v.replace(/\D/g, "").slice(0, 4)),
    cardholderName,
    setCardholderName,
    email,
    setEmail,
    isProcessing,
    isFormValid,
    handleSubmit,
    goToPricing,
    goToTerms,
    goToPrivacy,
  };
};
