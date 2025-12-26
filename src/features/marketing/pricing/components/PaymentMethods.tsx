import { ArrowRight, CreditCard, Smartphone } from "lucide-react";
import type { PaymentMethod, PlanType } from "../domain";

interface PaymentMethodsProps {
  selectedPlan: PlanType;
  onSelectPaymentMethod: (method: PaymentMethod) => void;
}

export function PaymentMethods({
  selectedPlan,
  onSelectPaymentMethod,
}: PaymentMethodsProps) {
  return (
    <div className="animate-fadeIn mb-8 rounded-2xl border border-gray-200 bg-white/80 p-6 backdrop-blur-sm md:mb-12 md:rounded-3xl md:p-10">
      <h3 className="mb-6 text-center text-xl text-gray-900 md:mb-8 md:text-2xl">
        お支払い方法を選択
      </h3>
      {selectedPlan === "monthly" ? (
        <MonthlyPaymentMethod onSelect={onSelectPaymentMethod} />
      ) : (
        <LifetimePaymentMethods onSelect={onSelectPaymentMethod} />
      )}
    </div>
  );
}

function MonthlyPaymentMethod({
  onSelect,
}: {
  onSelect: (method: "card") => void;
}) {
  return (
    <div className="mx-auto max-w-md">
      <button
        onClick={() => onSelect("card")}
        className="group w-full rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:from-blue-600 hover:to-blue-700 hover:shadow-xl md:rounded-2xl md:p-8"
      >
        <div className="mb-3 flex items-center gap-3 md:mb-4 md:gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 md:h-12 md:w-12 md:rounded-2xl">
            <CreditCard className="h-5 w-5 md:h-6 md:w-6" />
          </div>
          <div className="text-left">
            <h4 className="text-base md:text-lg">クレジットカード</h4>
            <p className="text-xs text-blue-100 md:text-sm">Stripe決済</p>
          </div>
        </div>
        <p className="mb-3 text-left text-xs text-blue-100 md:mb-4 md:text-sm">
          Visa / Mastercard / Amex / JCB
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm md:text-base">継続課金に対応</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 md:h-5 md:w-5" />
        </div>
      </button>
      <p className="mt-4 text-center text-xs text-gray-500 md:text-sm">
        ※ 月額プランはクレジットカードのみご利用いただけます
      </p>
    </div>
  );
}

function LifetimePaymentMethods({
  onSelect,
}: {
  onSelect: (method: PaymentMethod) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
      <button
        onClick={() => onSelect("card")}
        className="group rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:from-blue-600 hover:to-blue-700 hover:shadow-xl md:rounded-2xl md:p-8"
      >
        <div className="mb-3 flex items-center gap-3 md:mb-4 md:gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 md:h-12 md:w-12 md:rounded-2xl">
            <CreditCard className="h-5 w-5 md:h-6 md:w-6" />
          </div>
          <div className="text-left">
            <h4 className="text-base md:text-lg">クレジットカード</h4>
            <p className="text-xs text-blue-100 md:text-sm">Stripe決済</p>
          </div>
        </div>
        <p className="mb-3 text-left text-xs text-blue-100 md:mb-4 md:text-sm">
          Visa / Mastercard / Amex / JCB
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm md:text-base">即座に利用開始</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 md:h-5 md:w-5" />
        </div>
      </button>
      <button
        onClick={() =>
          alert(
            "PayPay決済は準備中です。現在はクレジットカードのみご利用いただけます。\n\n※ Stripe経由のPayPay決済を実装予定です。"
          )
        }
        className="group relative cursor-not-allowed rounded-xl bg-gradient-to-br from-red-500 to-red-600 p-6 text-white opacity-60 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:from-red-600 hover:to-red-700 hover:shadow-xl md:rounded-2xl md:p-8"
      >
        <div className="absolute -right-2 -top-2 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-yellow-900 shadow-lg">
          準備中
        </div>
        <div className="mb-3 flex items-center gap-3 md:mb-4 md:gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 md:h-12 md:w-12 md:rounded-2xl">
            <Smartphone className="h-5 w-5 md:h-6 md:w-6" />
          </div>
          <div className="text-left">
            <h4 className="text-base md:text-lg">PayPay</h4>
            <p className="text-xs text-red-100 md:text-sm">スマホ決済</p>
          </div>
        </div>
        <p className="mb-3 text-left text-xs text-red-100 md:mb-4 md:text-sm">
          PayPayアプリで簡単決済（準備中）
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm md:text-base">近日実装予定</span>
          <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
        </div>
      </button>
    </div>
  );
}
