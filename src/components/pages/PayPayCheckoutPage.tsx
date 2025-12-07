import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';

interface PayPayCheckoutPageProps {
  plan: 'monthly' | 'lifetime';
  onBack: () => void;
  onComplete: () => void;
  onViewTerms?: () => void;
  onViewPrivacy?: () => void;
}

export function PayPayCheckoutPage({ plan, onBack, onComplete, onViewTerms, onViewPrivacy }: PayPayCheckoutPageProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const planDetails = {
    monthly: {
      name: '月額プラン',
      price: 200,
      description: '月額課金',
    },
    lifetime: {
      name: '買い切りプラン',
      price: 3500,
      description: '永久利用',
    },
  };

  const selectedPlan = planDetails[plan];

  const handlePayment = () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-8 py-4 md:py-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors px-3 py-2 rounded-xl hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
              <span className="text-sm md:text-base">戻る</span>
            </button>
            <h1 className="text-lg md:text-2xl text-gray-900">PayPay決済</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-8 md:py-16 max-w-2xl">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* PayPay Header */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 md:px-10 py-6 md:py-8">
            <h2 className="text-white text-2xl md:text-3xl mb-2">PayPay</h2>
            <p className="text-red-50 text-sm md:text-base">PayPayでお支払い</p>
          </div>

          {/* Payment Details */}
          <div className="px-6 md:px-10 py-6 md:py-8">
            <div className="mb-8">
              <h3 className="text-lg md:text-xl text-gray-900 mb-4">お支払い内容</h3>
              <div className="bg-gray-50 rounded-2xl p-4 md:p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm md:text-base text-gray-700">{selectedPlan.name}</span>
                  <span className="font-semibold text-lg md:text-xl text-gray-900">¥{selectedPlan.price.toLocaleString()}</span>
                </div>
                <div className="text-xs md:text-sm text-gray-500">
                  {selectedPlan.description}
                </div>
              </div>
            </div>

            {/* PayPay Login Form */}
            <div className="space-y-4 md:space-y-5 mb-8">
              <div>
                <label className="block text-sm md:text-base text-gray-700 mb-2">
                  携帯電話番号 / PayPay ID
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm md:text-base"
                  placeholder="090-1234-5678"
                />
              </div>

              <div>
                <label className="block text-sm md:text-base text-gray-700 mb-2">
                  パスワード
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm md:text-base"
                  placeholder="パスワードを入力"
                />
              </div>
            </div>

            {/* Payment Button */}
            <button
              onClick={handlePayment}
              disabled={!phoneNumber || !password || isProcessing}
              className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 rounded-2xl hover:from-red-600 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 text-base md:text-lg shadow-lg"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  処理中...
                </>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  ¥{selectedPlan.price.toLocaleString()}を支払う
                </>
              )}
            </button>

            {/* Security Notice */}
            <div className="mt-6 text-xs md:text-sm text-gray-500 text-center">
              <p>このページはデモです。実際の決済は行われません。</p>
              <p className="mt-2">PayPay残高または登録済みのクレジットカードから支払われます</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
