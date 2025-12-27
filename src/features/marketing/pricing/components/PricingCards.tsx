import { ArrowRight, Check, Crown, Zap } from "lucide-react";
import { FEATURES, type PlanType } from "../domain";

interface PricingCardsProps {
  selectedPlan: PlanType | null;
  onSelectPlan: (plan: PlanType) => void;
}

export function PricingCards({
  selectedPlan,
  onSelectPlan,
}: PricingCardsProps) {
  return (
    <div className="mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-2 md:gap-8">
      <MonthlyPlanCard
        selected={selectedPlan === "monthly"}
        onSelect={() => onSelectPlan("monthly")}
      />
      <LifetimePlanCard
        selected={selectedPlan === "lifetime"}
        onSelect={() => onSelectPlan("lifetime")}
      />
    </div>
  );
}

function MonthlyPlanCard({
  selected,
  onSelect,
}: {
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`border-3 group relative rounded-3xl bg-white/80 p-6 text-left backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] md:rounded-[2rem] md:p-10 ${
        selected
          ? "border-purple-500 shadow-2xl shadow-purple-200"
          : "border-gray-200 hover:border-purple-300 hover:shadow-xl"
      }`}
    >
      <div className="mb-6 flex items-center gap-2 md:mb-8">
        <div className="rounded-xl bg-gradient-to-r from-purple-500 to-purple-400 p-2.5 text-white md:rounded-2xl md:p-3">
          <Zap className="h-5 w-5 md:h-6 md:w-6" />
        </div>
        <div>
          <h3 className="text-xl text-gray-900 md:text-2xl">月額プラン</h3>
          <p className="text-xs text-gray-500 md:text-sm">いつでも解約可能</p>
        </div>
      </div>
      <div className="mb-6 md:mb-8">
        <div className="mb-2 flex items-baseline gap-2">
          <span className="text-4xl text-gray-900 md:text-6xl">¥200</span>
          <span className="text-lg text-gray-500 md:text-xl">/月</span>
        </div>
        <p className="text-sm text-gray-600 md:text-base">税込価格</p>
      </div>
      <div className="mb-6 space-y-3 md:mb-8 md:space-y-4">
        {FEATURES.slice(0, 4).map((feature, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-purple-100 md:h-6 md:w-6">
              <Check className="h-3 w-3 text-purple-600 md:h-4 md:w-4" />
            </div>
            <span className="text-sm text-gray-700 md:text-base">
              {feature}
            </span>
          </div>
        ))}
        <p className="pl-8 text-xs text-gray-500 md:pl-9 md:text-sm">
          + その他全機能
        </p>
      </div>
      {selected && (
        <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-purple-500 md:right-6 md:top-6 md:h-8 md:w-8">
          <Check className="h-4 w-4 text-white md:h-5 md:w-5" />
        </div>
      )}
      <div className="mt-4 flex items-center gap-2 text-sm text-purple-600 opacity-0 transition-opacity group-hover:opacity-100 md:mt-6 md:text-base">
        このプランを選択 <ArrowRight className="h-4 w-4" />
      </div>
    </button>
  );
}

function LifetimePlanCard({
  selected,
  onSelect,
}: {
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`border-3 group relative rounded-3xl bg-gradient-to-br from-orange-50 to-pink-50 p-6 text-left transition-all duration-300 hover:scale-[1.02] md:rounded-[2rem] md:p-10 ${
        selected
          ? "border-orange-500 shadow-2xl shadow-orange-200"
          : "border-orange-200 hover:border-orange-400 hover:shadow-xl"
      }`}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-4 py-1.5 text-xs text-white shadow-lg md:-top-4 md:px-6 md:py-2 md:text-sm">
        おすすめ
      </div>
      <div className="mb-6 mt-2 flex items-center gap-2 md:mb-8 md:mt-4">
        <div className="rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 p-2.5 text-white md:rounded-2xl md:p-3">
          <Crown className="h-5 w-5 md:h-6 md:w-6" />
        </div>
        <div>
          <h3 className="text-xl text-gray-900 md:text-2xl">買い切りプラン</h3>
          <p className="text-xs text-orange-600 md:text-sm">永久ライセンス</p>
        </div>
      </div>
      <div className="mb-6 md:mb-8">
        <div className="mb-2 flex items-baseline gap-2">
          <span className="text-4xl text-gray-900 md:text-6xl">¥3,500</span>
        </div>
        <p className="mb-2 text-sm text-gray-600 md:text-base">
          税込・買い切り
        </p>
        <div className="inline-block rounded-full border border-orange-300 bg-orange-100 px-3 py-1.5 text-xs text-orange-700 md:px-4 md:py-2 md:text-sm">
          月額プランの約18ヶ月分
        </div>
      </div>
      <div className="mb-6 space-y-3 md:mb-8 md:space-y-4">
        {FEATURES.map((feature, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 md:h-6 md:w-6">
              <Check className="h-3 w-3 text-orange-600 md:h-4 md:w-4" />
            </div>
            <span className="text-sm text-gray-700 md:text-base">
              {feature}
            </span>
          </div>
        ))}
      </div>
      {selected && (
        <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 md:right-6 md:top-6 md:h-8 md:w-8">
          <Check className="h-4 w-4 text-white md:h-5 md:w-5" />
        </div>
      )}
      <div className="mt-4 flex items-center gap-2 text-sm text-orange-600 opacity-0 transition-opacity group-hover:opacity-100 md:mt-6 md:text-base">
        このプランを選択 <ArrowRight className="h-4 w-4" />
      </div>
    </button>
  );
}
