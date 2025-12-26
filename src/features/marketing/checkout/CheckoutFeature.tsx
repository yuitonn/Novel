import { Navigate } from "react-router";
import {
  CheckoutHeader,
  DemoNotice,
  OrderSummary,
  PaymentForm,
} from "./components";
import { useCheckout } from "./hooks/useCheckout";

/**
 * CheckoutFeature - クレジットカード決済機能コンポーネント
 * Requirements: 5.1, 5.3, 5.4
 */
export function CheckoutFeature() {
  const checkout = useCheckout();

  if (!checkout.plan) {
    return <Navigate to="/pricing" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <CheckoutHeader onBack={checkout.goToPricing} />
      <div className="container mx-auto max-w-5xl px-4 py-4 md:px-8 md:py-8">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <PaymentForm checkout={checkout} />
          </div>
          <div className="lg:col-span-2">
            <OrderSummary currentPlan={checkout.currentPlan!} />
          </div>
        </div>
      </div>
      <DemoNotice />
    </div>
  );
}
