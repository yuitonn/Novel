import { Check } from "lucide-react";
import type { usePayPayCheckout } from "../hooks/usePayPayCheckout";

interface PayPayFormProps {
  checkout: ReturnType<typeof usePayPayCheckout>;
}

export function PayPayForm({ checkout }: PayPayFormProps) {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 md:px-8 md:py-16">
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white/90 shadow-2xl backdrop-blur-sm">
        <PayPayBanner />
        <div className="px-6 py-6 md:px-10 md:py-8">
          <PaymentDetails plan={checkout.selectedPlan!} />
          <PayPayInputFields
            phoneNumber={checkout.phoneNumber}
            password={checkout.password}
            onPhoneChange={checkout.setPhoneNumber}
            onPasswordChange={checkout.setPassword}
          />
          <SubmitButton
            price={checkout.selectedPlan!.price}
            isValid={checkout.isFormValid}
            isProcessing={checkout.isProcessing}
            onClick={checkout.handlePayment}
          />
          <DemoFooter />
        </div>
      </div>
    </div>
  );
}

function PayPayBanner() {
  return (
    <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-6 md:px-10 md:py-8">
      <h2 className="mb-2 text-2xl text-white md:text-3xl">PayPay</h2>
      <p className="text-sm text-red-50 md:text-base">PayPayでお支払い</p>
    </div>
  );
}

interface PlanInfo {
  name: string;
  price: number;
  description: string;
}

function PaymentDetails({ plan }: { plan: PlanInfo }) {
  return (
    <div className="mb-8">
      <h3 className="mb-4 text-lg text-gray-900 md:text-xl">お支払い内容</h3>
      <div className="space-y-3 rounded-2xl bg-gray-50 p-4 md:p-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700 md:text-base">
            {plan.name}
          </span>
          <span className="text-lg font-semibold text-gray-900 md:text-xl">
            ¥{plan.price.toLocaleString()}
          </span>
        </div>
        <div className="text-xs text-gray-500 md:text-sm">
          {plan.description}
        </div>
      </div>
    </div>
  );
}

interface PayPayInputFieldsProps {
  phoneNumber: string;
  password: string;
  onPhoneChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
}

function PayPayInputFields({
  phoneNumber,
  password,
  onPhoneChange,
  onPasswordChange,
}: PayPayInputFieldsProps) {
  return (
    <div className="mb-8 space-y-4 md:space-y-5">
      <div>
        <label className="mb-2 block text-sm text-gray-700 md:text-base">
          携帯電話番号 / PayPay ID
        </label>
        <input
          type="tel"
          value={phoneNumber}
          onChange={(e) => onPhoneChange(e.target.value)}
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
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-red-500 md:text-base"
          placeholder="パスワードを入力"
        />
      </div>
    </div>
  );
}

interface SubmitButtonProps {
  price: number;
  isValid: boolean;
  isProcessing: boolean;
  onClick: () => void;
}

function SubmitButton({
  price,
  isValid,
  isProcessing,
  onClick,
}: SubmitButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={!isValid || isProcessing}
      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 py-4 text-base text-white shadow-lg transition-all hover:from-red-600 hover:to-red-700 disabled:cursor-not-allowed disabled:opacity-50 md:text-lg"
    >
      {isProcessing ? (
        <>
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
          処理中...
        </>
      ) : (
        <>
          <Check className="h-5 w-5" />¥{price.toLocaleString()}を支払う
        </>
      )}
    </button>
  );
}

function DemoFooter() {
  return (
    <div className="mt-6 text-center text-xs text-gray-500 md:text-sm">
      <p>このページはデモです。実際の決済は行われません。</p>
      <p className="mt-2">
        PayPay残高または登録済みのクレジットカードから支払われます
      </p>
    </div>
  );
}
