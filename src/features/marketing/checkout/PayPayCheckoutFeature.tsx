import { Navigate } from "react-router";
import { PayPayForm, PayPayHeader } from "./components";
import { usePayPayCheckout } from "./hooks/usePayPayCheckout";

/**
 * PayPayCheckoutFeature - PayPay決済機能コンポーネント
 * Requirements: 5.2, 5.3, 5.4
 */
export function PayPayCheckoutFeature() {
  const checkout = usePayPayCheckout();

  if (!checkout.plan) {
    return <Navigate to="/pricing" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <PayPayHeader onBack={checkout.goToPricing} />
      <PayPayForm checkout={checkout} />
    </div>
  );
}
