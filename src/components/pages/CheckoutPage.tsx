import { useState } from 'react';
import { CreditCard, Lock, ArrowLeft, Check, Sparkles } from 'lucide-react';
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';

interface CheckoutPageProps {
  plan: 'monthly' | 'lifetime';
  onComplete: () => void;
  onBack: () => void;
  onViewTerms?: () => void;
  onViewPrivacy?: () => void;
}

export function CheckoutPage({ plan, onComplete, onBack, onViewTerms, onViewPrivacy }: CheckoutPageProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [email, setEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const plans = {
    monthly: {
      name: '月額プラン',
      price: '¥200',
      period: '/月',
      description: 'いつでも解約可能',
      trialText: '2ヶ月無料、その後¥200/月'
    },
    lifetime: {
      name: '買い切りプラン',
      price: '¥3,500',
      period: '',
      description: '永久ライセンス',
      trialText: '2ヶ月無料、その後¥3,500の一括払い'
    }
  };

  const currentPlan = plans[plan];

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\s/g, '');
    const formatted = numbers.match(/.{1,4}/g)?.join(' ') || numbers;
    return formatted.slice(0, 19); // 16 digits + 3 spaces
  };

  const formatExpiryDate = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length >= 2) {
      return numbers.slice(0, 2) + '/' + numbers.slice(2, 4);
    }
    return numbers;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // In production, this would call Stripe API
    console.log('Processing payment with Stripe...', {
      plan,
      email,
      cardNumber: cardNumber.replace(/\s/g, '').slice(-4), // Last 4 digits only
    });

    onComplete();
  };

  const isFormValid = 
    cardNumber.replace(/\s/g, '').length === 16 &&
    expiryDate.length === 5 &&
    cvc.length >= 3 &&
    cardholderName.length > 0 &&
    email.includes('@');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="container mx-auto px-4 md:px-8 pt-6 md:pt-8">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors px-4 py-2 rounded-xl hover:bg-white/50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden md:inline">戻る</span>
          </button>
          <img 
            src={logoImage} 
            alt="for Do Logo" 
            className="h-10 md:h-14 w-auto object-contain"
          />
          <div className="w-20 md:w-32"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-4 md:py-8 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-10 border border-gray-200 shadow-xl">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl md:rounded-2xl flex items-center justify-center">
                  <CreditCard className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl text-gray-900">お支払い情報</h2>
                  <p className="text-xs md:text-sm text-gray-500">安全なStripe決済</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                {/* Email */}
                <div>
                  <label className="block text-sm md:text-base text-gray-700 mb-2">
                    メールアドレス
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 md:px-5 md:py-4 border-2 border-gray-300 rounded-xl md:rounded-2xl focus:border-purple-500 focus:outline-none transition-colors text-sm md:text-base"
                    required
                  />
                </div>

                {/* Card Number */}
                <div>
                  <label className="block text-sm md:text-base text-gray-700 mb-2">
                    カード番号
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 md:px-5 md:py-4 pr-12 md:pr-14 border-2 border-gray-300 rounded-xl md:rounded-2xl focus:border-purple-500 focus:outline-none transition-colors text-sm md:text-base font-mono"
                      maxLength={19}
                      required
                    />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 md:w-6 md:h-6 text-gray-400" />
                  </div>
                  <p className="text-xs md:text-sm text-gray-500 mt-2">
                    Visa, Mastercard, Amex, JCB
                  </p>
                </div>

                {/* Expiry and CVC */}
                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm md:text-base text-gray-700 mb-2">
                      有効期限
                    </label>
                    <input
                      type="text"
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 md:px-5 md:py-4 border-2 border-gray-300 rounded-xl md:rounded-2xl focus:border-purple-500 focus:outline-none transition-colors text-sm md:text-base font-mono"
                      maxLength={5}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm md:text-base text-gray-700 mb-2">
                      CVC
                    </label>
                    <input
                      type="text"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="123"
                      className="w-full px-4 py-3 md:px-5 md:py-4 border-2 border-gray-300 rounded-xl md:rounded-2xl focus:border-purple-500 focus:outline-none transition-colors text-sm md:text-base font-mono"
                      maxLength={4}
                      required
                    />
                  </div>
                </div>

                {/* Cardholder Name */}
                <div>
                  <label className="block text-sm md:text-base text-gray-700 mb-2">
                    カード名義人
                  </label>
                  <input
                    type="text"
                    value={cardholderName}
                    onChange={(e) => setCardholderName(e.target.value)}
                    placeholder="TARO YAMADA"
                    className="w-full px-4 py-3 md:px-5 md:py-4 border-2 border-gray-300 rounded-xl md:rounded-2xl focus:border-purple-500 focus:outline-none transition-colors text-sm md:text-base uppercase"
                    required
                  />
                </div>

                {/* Security Notice */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl md:rounded-2xl p-4 md:p-5 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs md:text-sm text-blue-900 mb-1">
                      安全な決済
                    </p>
                    <p className="text-xs text-blue-700">
                      お支払い情報は暗号化され、Stripeによって安全に処理されます。当社はカード情報を保存しません。
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!isFormValid || isProcessing}
                  className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl text-base md:text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                    isFormValid && !isProcessing
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02]'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      処理中...
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
                      2ヶ月無料トライアルを開始
                    </>
                  )}
                </button>

                <p className="text-xs md:text-sm text-gray-500 text-center">
                  登録することで、
                  <a 
                    href="#" 
                    className="text-purple-600 hover:underline" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (onViewTerms) onViewTerms();
                    }}
                  >
                    利用規約
                  </a>
                  および
                  <a 
                    href="#" 
                    className="text-purple-600 hover:underline" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (onViewPrivacy) onViewPrivacy();
                    }}
                  >
                    プライバシーポリシー
                  </a>
                  に同意したものとみなされます。
                </p>
              </form>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200 shadow-xl sticky top-8">
              <h3 className="text-lg md:text-xl text-gray-900 mb-6">注文内容</h3>

              <div className="space-y-4 md:space-y-6 mb-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-base md:text-lg text-gray-900 mb-1">{currentPlan.name}</p>
                    <p className="text-xs md:text-sm text-gray-500">{currentPlan.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg md:text-xl text-gray-900">
                      {currentPlan.price}
                      <span className="text-sm md:text-base text-gray-500">{currentPlan.period}</span>
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 md:pt-6">
                  <div className="flex items-center gap-2 mb-3 md:mb-4">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    <span className="text-sm md:text-base text-purple-600">無料トライアル期間</span>
                  </div>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
                    {currentPlan.trialText}
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-4 md:pt-6">
                  <div className="flex justify-between text-base md:text-lg mb-2">
                    <span className="text-gray-700">今日のお支払い</span>
                    <span className="text-xl md:text-2xl text-green-600">¥0</span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-500">
                    2ヶ月の無料トライアル
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl md:rounded-2xl p-4 md:p-5 space-y-2 md:space-y-3">
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs md:text-sm text-gray-700">2ヶ月すべての機能を無料で利用</p>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs md:text-sm text-gray-700">期間中いつでもキャンセル可能</p>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs md:text-sm text-gray-700">キャンセル時は料金が発生しません</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  🔒 256ビットSSL暗号化通信
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Development Notice */}
        <div className="mt-8 bg-yellow-50 border-2 border-yellow-300 rounded-2xl md:rounded-3xl p-4 md:p-6 text-center">
          <p className="text-sm md:text-base text-yellow-800 mb-2">
            ⚠️ デモ版のお知らせ
          </p>
          <p className="text-xs md:text-sm text-yellow-700">
            これはデモ画面です。実際の決済は行われません。テストカード番号: 4242 4242 4242 4242
          </p>
        </div>
      </div>
    </div>
  );
}