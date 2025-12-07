import { useState } from 'react';
import { Check, CreditCard, Smartphone, ArrowRight, Sparkles, Zap, Crown } from 'lucide-react';
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';

interface PricingPageProps {
  onSelectPlan: (plan: 'monthly' | 'lifetime', paymentMethod?: 'card' | 'paypay') => void;
  onBack: () => void;
}

export function PricingPage({ onSelectPlan, onBack }: PricingPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'lifetime' | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'card' | 'paypay' | null>(null);

  const features = [
    'プロジェクト管理（Projector）',
    '4象限タスク管理（Hobbit）',
    'タスク詳細設計（Design）',
    '振り返り記事作成（Novel）',
    'ドラッグ&ドロップ対応',
    'Markdownエディタ',
    'データ無制限保存',
    '全機能アクセス'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="container mx-auto px-4 md:px-8 pt-6 md:pt-8">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <button
            onClick={onBack}
            className="text-gray-600 hover:text-gray-900 transition-colors px-4 py-2 rounded-xl hover:bg-white/50"
          >
            ← 戻る
          </button>
          <img 
            src={logoImage} 
            alt="for Do Logo" 
            className="h-10 md:h-14 w-auto object-contain"
          />
          <div className="w-20"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-full mb-6 md:mb-8 shadow-lg">
            <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
            <span className="text-sm md:text-base tracking-wide">2ヶ月無料トライアル</span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl text-gray-900 mb-4 md:mb-6 tracking-tight">
            プランを選択
          </h1>
          <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            2ヶ月は完全無料。期間中いつでもキャンセル可能です。
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {/* Monthly Plan */}
          <button
            onClick={() => setSelectedPlan('monthly')}
            className={`relative bg-white/80 backdrop-blur-sm rounded-3xl md:rounded-[2rem] p-6 md:p-10 border-3 transition-all duration-300 text-left group hover:scale-[1.02] ${
              selectedPlan === 'monthly'
                ? 'border-purple-500 shadow-2xl shadow-purple-200'
                : 'border-gray-200 hover:border-purple-300 hover:shadow-xl'
            }`}
          >
            {/* Badge */}
            <div className="flex items-center gap-2 mb-6 md:mb-8">
              <div className="bg-gradient-to-r from-purple-500 to-purple-400 text-white p-2.5 md:p-3 rounded-xl md:rounded-2xl">
                <Zap className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl text-gray-900">月額プラン</h3>
                <p className="text-xs md:text-sm text-gray-500">いつでも解約可能</p>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6 md:mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl md:text-6xl text-gray-900">¥200</span>
                <span className="text-lg md:text-xl text-gray-500">/月</span>
              </div>
              <p className="text-sm md:text-base text-gray-600">税込価格</p>
            </div>

            {/* Features */}
            <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
              {features.slice(0, 4).map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 md:w-6 md:h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 md:w-4 md:h-4 text-purple-600" />
                  </div>
                  <span className="text-sm md:text-base text-gray-700">{feature}</span>
                </div>
              ))}
              <p className="text-xs md:text-sm text-gray-500 pl-8 md:pl-9">+ その他全機能</p>
            </div>

            {/* Selection Indicator */}
            {selectedPlan === 'monthly' && (
              <div className="absolute top-4 right-4 md:top-6 md:right-6 w-6 h-6 md:w-8 md:h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
            )}

            {/* Hover effect */}
            <div className="mt-4 md:mt-6 text-purple-600 text-sm md:text-base flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              このプランを選択 <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Lifetime Plan */}
          <button
            onClick={() => setSelectedPlan('lifetime')}
            className={`relative bg-gradient-to-br from-orange-50 to-pink-50 rounded-3xl md:rounded-[2rem] p-6 md:p-10 border-3 transition-all duration-300 text-left group hover:scale-[1.02] ${
              selectedPlan === 'lifetime'
                ? 'border-orange-500 shadow-2xl shadow-orange-200'
                : 'border-orange-200 hover:border-orange-400 hover:shadow-xl'
            }`}
          >
            {/* Popular Badge */}
            <div className="absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 md:px-6 py-1.5 md:py-2 rounded-full text-xs md:text-sm shadow-lg">
              おすすめ
            </div>

            {/* Badge */}
            <div className="flex items-center gap-2 mb-6 md:mb-8 mt-2 md:mt-4">
              <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white p-2.5 md:p-3 rounded-xl md:rounded-2xl">
                <Crown className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl text-gray-900">買い切りプラン</h3>
                <p className="text-xs md:text-sm text-orange-600">永久ライセンス</p>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6 md:mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl md:text-6xl text-gray-900">¥3,500</span>
              </div>
              <p className="text-sm md:text-base text-gray-600 mb-2">税込・買い切り</p>
              <div className="inline-block bg-orange-100 border border-orange-300 text-orange-700 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm">
                月額プランの約18ヶ月分
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 md:w-6 md:h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 md:w-4 md:h-4 text-orange-600" />
                  </div>
                  <span className="text-sm md:text-base text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Selection Indicator */}
            {selectedPlan === 'lifetime' && (
              <div className="absolute top-4 right-4 md:top-6 md:right-6 w-6 h-6 md:w-8 md:h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
            )}

            {/* Hover effect */}
            <div className="mt-4 md:mt-6 text-orange-600 text-sm md:text-base flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              このプランを選択 <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>

        {/* Payment Methods */}
        {selectedPlan && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-10 border border-gray-200 mb-8 md:mb-12 animate-fadeIn">
            <h3 className="text-xl md:text-2xl text-gray-900 mb-6 md:mb-8 text-center">
              お支払い方法を選択
            </h3>
            
            {selectedPlan === 'monthly' ? (
              // Monthly plan: Credit card only
              <div className="max-w-md mx-auto">
                <button
                  onClick={() => {
                    onSelectPlan(selectedPlan, 'card');
                    setSelectedPaymentMethod('card');
                  }}
                  className="w-full bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl md:rounded-2xl p-6 md:p-8 transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl group"
                >
                  <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center">
                      <CreditCard className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-base md:text-lg">クレジットカード</h4>
                      <p className="text-xs md:text-sm text-blue-100">Stripe決済</p>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-blue-100 text-left mb-3 md:mb-4">
                    Visa / Mastercard / Amex / JCB
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm md:text-base">継続課金に対応</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
                <p className="text-xs md:text-sm text-gray-500 text-center mt-4">
                  ※ 月額プランはクレジットカードのみご利用いただけます
                </p>
              </div>
            ) : (
              // Lifetime plan: Credit card or PayPay
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* Credit Card */}
                <button
                  onClick={() => {
                    onSelectPlan(selectedPlan, 'card');
                    setSelectedPaymentMethod('card');
                  }}
                  className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl md:rounded-2xl p-6 md:p-8 transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl group"
                >
                  <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center">
                      <CreditCard className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-base md:text-lg">クレジットカード</h4>
                      <p className="text-xs md:text-sm text-blue-100">Stripe決済</p>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-blue-100 text-left mb-3 md:mb-4">
                    Visa / Mastercard / Amex / JCB
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm md:text-base">即座に利用開始</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                {/* PayPay */}
                <button
                  onClick={() => {
                    alert('PayPay決済は準備中です。現在はクレジットカードのみご利用いただけます。\n\n※ Stripe経由のPayPay決済を実装予定です。');
                  }}
                  className="relative bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl md:rounded-2xl p-6 md:p-8 transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl group opacity-60 cursor-not-allowed"
                >
                  {/* Coming Soon Badge */}
                  <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                    準備中
                  </div>
                  
                  <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center">
                      <Smartphone className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-base md:text-lg">PayPay</h4>
                      <p className="text-xs md:text-sm text-red-100">スマホ決済</p>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-red-100 text-left mb-3 md:mb-4">
                    PayPayアプリで簡単決済（準備中）
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm md:text-base">近日実装予定</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Free Trial Notice */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300 rounded-2xl md:rounded-3xl p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-purple-600" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg md:text-xl text-gray-900 mb-2">2ヶ月無料トライアル</h4>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                今すぐ登録すると、2ヶ月すべての機能を無料でお試しいただけます。トライアル期間中はいつでもキャンセル可能で、料金は一切発生しません。
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="text-center space-y-4 md:space-y-6 text-sm md:text-base text-gray-600">
          <p>💳 安全なStripe決済を使用しています</p>
          <p>🔒 クレジットカード情報は暗号化されて保護されます</p>
          <p>✨ トライアル期間中のキャンセルで料金は発生しません</p>
        </div>
      </div>
    </div>
  );
}