import { Check } from "lucide-react";

export function PricingSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Gradient Background - smooth transition from white to pastel */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 via-purple-50/70 to-pink-50"></div>

      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-purple-300 blur-3xl"></div>
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-pink-300 blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-12 text-center md:mb-20">
            <h3 className="mb-6 text-3xl tracking-tight text-gray-900 md:text-6xl">
              料金プラン
            </h3>
            <p className="mb-4 text-lg text-gray-600 md:text-2xl">
              月に飲み物1つ分の料金で、目標達成をサポート
            </p>
            <p className="text-sm text-gray-500 md:text-base">
              まずは2ヶ月、無料でお試しください
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {/* Monthly Plan */}
            <div className="rounded-3xl border-2 border-purple-200 bg-white/80 p-8 shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl md:rounded-[2.5rem] md:p-12">
              <div className="mb-8 text-center">
                <div className="mb-6 inline-block rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 text-sm text-white md:text-base">
                  人気プラン
                </div>
                <h4 className="mb-4 text-2xl text-gray-900 md:text-3xl">
                  月額プラン
                </h4>
                <div className="mb-4 flex items-end justify-center gap-2">
                  <span className="text-5xl text-gray-900 md:text-7xl">
                    ¥200
                  </span>
                  <span className="mb-2 text-xl text-gray-500 md:text-2xl">
                    /月
                  </span>
                </div>
                <p className="text-sm text-gray-600 md:text-base">
                  コーヒー1杯分で始められる
                </p>
              </div>
              <ul className="mb-8 space-y-4">
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                  <span className="text-sm md:text-base">
                    2ヶ月の無料トライアル
                  </span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-500 md:h-6 md:w-6" />
                  <span className="text-sm md:text-base">全機能が使い放題</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-500 md:h-6 md:w-6" />
                  <span className="text-sm md:text-base">
                    いつでもキャンセル可能
                  </span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-500 md:h-6 md:w-6" />
                  <span className="text-sm md:text-base">
                    クレジットカード決済
                  </span>
                </li>
              </ul>
            </div>

            {/* Lifetime Plan */}
            <div className="rounded-3xl border-2 border-blue-200 bg-white/80 p-8 shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl md:rounded-[2.5rem] md:p-12">
              <div className="mb-8 text-center">
                <div className="mb-6 inline-block rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2 text-sm text-white md:text-base">
                  お得プラン
                </div>
                <h4 className="mb-4 text-2xl text-gray-900 md:text-3xl">
                  買い切りプラン
                </h4>
                <div className="mb-4 flex items-end justify-center gap-2">
                  <span className="text-5xl text-gray-900 md:text-7xl">
                    ¥3,500
                  </span>
                </div>
                <p className="text-sm text-gray-600 md:text-base">
                  約1年半分の料金で永久に使える
                </p>
              </div>
              <ul className="mb-8 space-y-4">
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                  <span className="text-sm md:text-base">
                    2週間の無料トライアル
                  </span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                  <span className="text-sm md:text-base">全機能が使い放題</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                  <span className="text-sm md:text-base">
                    一度きりのお支払い
                  </span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                  <span className="text-sm md:text-base">
                    クレジットカード・PayPay対応予定
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="rounded-2xl border border-gray-200 bg-white/60 p-6 text-center backdrop-blur-sm md:rounded-3xl md:p-8">
            <p className="text-sm leading-relaxed text-gray-600 md:text-base">
              💡 どちらのプランも
              <span className="text-purple-600">2ヶ月無料</span>
              でお試しいただけます。
              <br className="hidden md:inline" />
              トライアル期間中はいつでもキャンセル可能で、料金は一切かかりません。
            </p>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade to purple/pink for CTA */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-b from-transparent via-purple-100/50 to-purple-200/80 md:h-48"></div>
    </section>
  );
}
