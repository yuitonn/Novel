import {
  ArrowRight,
  Check,
  CreditCard,
  Crown,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { usePricing } from "./hooks/usePricing";

const logoImage = "/images/logo.png";

const features = [
  "プロジェクト管理（Projector）",
  "4象限タスク管理（Hobbit）",
  "タスク詳細設計（Design）",
  "振り返り記事作成（Novel）",
  "ドラッグ&ドロップ対応",
  "Markdownエディタ",
  "データ無制限保存",
  "全機能アクセス",
];

/**
 * PricingFeature - 料金プラン選択機能コンポーネント
 * Requirements: 4.1, 4.2
 */
export function PricingFeature() {
  const {
    selectedPlan,
    handleSelectPlan,
    handleSelectPaymentMethod,
    handleBack,
  } = usePricing();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Header onBack={handleBack} />
      <MainContent
        selectedPlan={selectedPlan}
        onSelectPlan={handleSelectPlan}
        onSelectPaymentMethod={handleSelectPaymentMethod}
      />
    </div>
  );
}

function Header({ onBack }: { onBack: () => void }) {
  return (
    <div className="container mx-auto px-4 pt-6 md:px-8 md:pt-8">
      <div className="mb-8 flex items-center justify-between md:mb-12">
        <button
          onClick={onBack}
          className="rounded-xl px-4 py-2 text-gray-600 transition-colors hover:bg-white/50 hover:text-gray-900"
        >
          ← 戻る
        </button>
        <img
          src={logoImage}
          alt="for Do Logo"
          className="h-10 w-auto object-contain md:h-14"
        />
        <div className="w-20"></div>
      </div>
    </div>
  );
}

interface MainContentProps {
  selectedPlan: "monthly" | "lifetime" | null;
  onSelectPlan: (plan: "monthly" | "lifetime") => void;
  onSelectPaymentMethod: (method: "card" | "paypay") => void;
}

function MainContent({
  selectedPlan,
  onSelectPlan,
  onSelectPaymentMethod,
}: MainContentProps) {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
      <HeroSection />
      <PricingCards selectedPlan={selectedPlan} onSelectPlan={onSelectPlan} />
      {selectedPlan && (
        <PaymentMethods
          selectedPlan={selectedPlan}
          onSelectPaymentMethod={onSelectPaymentMethod}
        />
      )}
      <FreeTrialNotice />
      <FAQ />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="mb-12 text-center md:mb-16">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 text-white shadow-lg md:mb-8 md:px-6 md:py-3">
        <Sparkles className="h-4 w-4 md:h-5 md:w-5" />
        <span className="text-sm tracking-wide md:text-base">
          2ヶ月無料トライアル
        </span>
      </div>
      <h1 className="mb-4 text-3xl tracking-tight text-gray-900 md:mb-6 md:text-5xl lg:text-6xl">
        プランを選択
      </h1>
      <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 md:text-xl">
        2ヶ月は完全無料。期間中いつでもキャンセル可能です。
      </p>
    </div>
  );
}

interface PricingCardsProps {
  selectedPlan: "monthly" | "lifetime" | null;
  onSelectPlan: (plan: "monthly" | "lifetime") => void;
}

function PricingCards({ selectedPlan, onSelectPlan }: PricingCardsProps) {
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
        {features.slice(0, 4).map((feature, index) => (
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
        {features.map((feature, index) => (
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

interface PaymentMethodsProps {
  selectedPlan: "monthly" | "lifetime";
  onSelectPaymentMethod: (method: "card" | "paypay") => void;
}

function PaymentMethods({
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
  onSelect: (method: "card" | "paypay") => void;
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

function FreeTrialNotice() {
  return (
    <div className="mb-8 rounded-2xl border-2 border-purple-300 bg-gradient-to-r from-purple-100 to-pink-100 p-6 md:rounded-3xl md:p-8">
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white md:h-16 md:w-16">
          <Sparkles className="h-6 w-6 text-purple-600 md:h-8 md:w-8" />
        </div>
        <div className="flex-1">
          <h4 className="mb-2 text-lg text-gray-900 md:text-xl">
            2ヶ月無料トライアル
          </h4>
          <p className="text-sm leading-relaxed text-gray-700 md:text-base">
            今すぐ登録すると、2ヶ月すべての機能を無料でお試しいただけます。トライアル期間中はいつでもキャンセル可能で、料金は一切発生しません。
          </p>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  return (
    <div className="space-y-4 text-center text-sm text-gray-600 md:space-y-6 md:text-base">
      <p>💳 安全なStripe決済を使用しています</p>
      <p>🔒 クレジットカード情報は暗号化されて保護されます</p>
      <p>✨ トライアル期間中のキャンセルで料金は発生しません</p>
    </div>
  );
}
