import { ArrowLeft, Check } from "lucide-react";
import { Navigate } from "react-router";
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
      <Header onBack={checkout.goToPricing} />
      <MainContent checkout={checkout} />
    </div>
  );
}

function Header({ onBack }: { onBack: () => void }) {
  return (
    <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 md:px-8 md:py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
            <span className="text-sm md:text-base">戻る</span>
          </button>
          <h1 className="text-lg text-gray-900 md:text-2xl">PayPay決済</h1>
        </div>
      </div>
    </div>
  );
}

function MainContent({
  checkout,
}: {
  checkout: ReturnType<typeof usePayPayCheckout>;
}) {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 md:px-8 md:py-16">
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white/90 shadow-2xl backdrop-blur-sm">
        <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-6 md:px-10 md:py-8">
          <h2 className="mb-2 text-2xl text-white md:text-3xl">PayPay</h2>
          <p className="text-sm text-red-50 md:text-base">PayPayでお支払い</p>
        </div>

        <div className="px-6 py-6 md:px-10 md:py-8">
          <div className="mb-8">
            <h3 className="mb-4 text-lg text-gray-900 md:text-xl">
              お支払い内容
            </h3>
            <div className="space-y-3 rounded-2xl bg-gray-50 p-4 md:p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 md:text-base">
                  {checkout.selectedPlan!.name}
                </span>
                <span className="text-lg font-semibold text-gray-900 md:text-xl">
                  ¥{checkout.selectedPlan!.price.toLocaleString()}
                </span>
              </div>
              <div className="text-xs text-gray-500 md:text-sm">
                {checkout.selectedPlan!.description}
              </div>
            </div>
          </div>

          <div className="mb-8 space-y-4 md:space-y-5">
            <div>
              <label className="mb-2 block text-sm text-gray-700 md:text-base">
                携帯電話番号 / PayPay ID
              </label>
              <input
                type="tel"
                value={checkout.phoneNumber}
                onChange={(e) => checkout.setPhoneNumber(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-red-500 md:text-base"
                placeholder="090-1234-5678"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-gray-700 md:text-base">
                パスワード
              </label>
              <input
                type="password"
                value={checkout.password}
                onChange={(e) => checkout.setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-red-500 md:text-base"
                placeholder="パスワードを入力"
              />
            </div>
          </div>

          <button
            onClick={checkout.handlePayment}
            disabled={!checkout.isFormValid || checkout.isProcessing}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 py-4 text-base text-white shadow-lg transition-all hover:from-red-600 hover:to-red-700 disabled:cursor-not-allowed disabled:opacity-50 md:text-lg"
          >
            {checkout.isProcessing ? (
              <>
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                処理中...
              </>
            ) : (
              <>
                <Check className="h-5 w-5" />¥
                {checkout.selectedPlan!.price.toLocaleString()}を支払う
              </>
            )}
          </button>

          <div className="mt-6 text-center text-xs text-gray-500 md:text-sm">
            <p>このページはデモです。実際の決済は行われません。</p>
            <p className="mt-2">
              PayPay残高または登録済みのクレジットカードから支払われます
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
