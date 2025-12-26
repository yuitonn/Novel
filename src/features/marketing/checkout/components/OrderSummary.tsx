import { Check, Sparkles } from "lucide-react";

interface PlanInfo {
  name: string;
  price: string;
  period: string;
  description: string;
  trialText: string;
}

interface OrderSummaryProps {
  currentPlan: PlanInfo;
}

export function OrderSummary({ currentPlan }: OrderSummaryProps) {
  return (
    <div className="sticky top-8 rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur-sm md:rounded-3xl md:p-8">
      <h3 className="mb-6 text-lg text-gray-900 md:text-xl">注文内容</h3>

      <div className="mb-6 space-y-4 md:space-y-6">
        <PlanDetails plan={currentPlan} />
        <TrialInfo trialText={currentPlan.trialText} />
        <TodayPayment />
      </div>

      <BenefitsList />

      <div className="mt-6 border-t border-gray-200 pt-6">
        <p className="text-center text-xs text-gray-500">
          🔒 256ビットSSL暗号化通信
        </p>
      </div>
    </div>
  );
}

function PlanDetails({ plan }: { plan: PlanInfo }) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <p className="mb-1 text-base text-gray-900 md:text-lg">{plan.name}</p>
        <p className="text-xs text-gray-500 md:text-sm">{plan.description}</p>
      </div>
      <div className="text-right">
        <p className="text-lg text-gray-900 md:text-xl">
          {plan.price}
          <span className="text-sm text-gray-500 md:text-base">
            {plan.period}
          </span>
        </p>
      </div>
    </div>
  );
}

function TrialInfo({ trialText }: { trialText: string }) {
  return (
    <div className="border-t border-gray-200 pt-4 md:pt-6">
      <div className="mb-3 flex items-center gap-2 md:mb-4">
        <Sparkles className="h-5 w-5 text-purple-600" />
        <span className="text-sm text-purple-600 md:text-base">
          無料トライアル期間
        </span>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-gray-700 md:text-base">
        {trialText}
      </p>
    </div>
  );
}

function TodayPayment() {
  return (
    <div className="border-t border-gray-200 pt-4 md:pt-6">
      <div className="mb-2 flex justify-between text-base md:text-lg">
        <span className="text-gray-700">今日のお支払い</span>
        <span className="text-xl text-green-600 md:text-2xl">¥0</span>
      </div>
      <p className="text-xs text-gray-500 md:text-sm">2ヶ月の無料トライアル</p>
    </div>
  );
}

function BenefitsList() {
  const benefits = [
    "2ヶ月すべての機能を無料で利用",
    "期間中いつでもキャンセル可能",
    "キャンセル時は料金が発生しません",
  ];

  return (
    <div className="space-y-2 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 p-4 md:space-y-3 md:rounded-2xl md:p-5">
      {benefits.map((benefit, index) => (
        <div key={index} className="flex items-start gap-2">
          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-600 md:h-5 md:w-5" />
          <p className="text-xs text-gray-700 md:text-sm">{benefit}</p>
        </div>
      ))}
    </div>
  );
}
