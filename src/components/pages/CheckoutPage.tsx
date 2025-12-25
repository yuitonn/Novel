import { ArrowLeft, Check, CreditCard, Lock, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { Navigate } from "react-router";
import { useAppNavigation } from "../../hooks/useAppNavigation";

// 画像パスを定数として定義（ローカル開発用）
const logoImage = "/images/logo.png";

/**
 * CheckoutPage - クレジットカード決済ページ
 * Requirements: 5.1, 5.3, 5.4, 5.5
 */
export function CheckoutPage() {
  const { getPlan, goToApp, goToPricing, goToTerms, goToPrivacy } =
    useAppNavigation();
  const plan = getPlan();

  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // planパラメータがない場合は料金ページへリダイレクト
  if (!plan) {
    return <Navigate to="/pricing" replace />;
  }

  const plans = {
    monthly: {
      name: "月額プラン",
      price: "¥200",
      period: "/月",
      description: "いつでも解約可能",
      trialText: "2ヶ月無料、その後¥200/月",
    },
    lifetime: {
      name: "買い切りプラン",
      price: "¥3,500",
      period: "",
      description: "永久ライセンス",
      trialText: "2ヶ月無料、その後¥3,500の一括払い",
    },
  };

  const currentPlan = plans[plan];

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\s/g, "");
    const formatted = numbers.match(/.{1,4}/g)?.join(" ") || numbers;
    return formatted.slice(0, 19); // 16 digits + 3 spaces
  };

  const formatExpiryDate = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length >= 2) {
      return numbers.slice(0, 2) + "/" + numbers.slice(2, 4);
    }
    return numbers;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In production, this would call Stripe API
    console.log("Processing payment with Stripe...", {
      plan,
      email,
      cardNumber: cardNumber.replace(/\s/g, "").slice(-4), // Last 4 digits only
    });

    goToApp();
  };

  const isFormValid =
    cardNumber.replace(/\s/g, "").length === 16 &&
    expiryDate.length === 5 &&
    cvc.length >= 3 &&
    cardholderName.length > 0 &&
    email.includes("@");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="container mx-auto px-4 pt-6 md:px-8 md:pt-8">
        <div className="mb-6 flex items-center justify-between md:mb-8">
          <button
            onClick={goToPricing}
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-gray-600 transition-colors hover:bg-white/50 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden md:inline">戻る</span>
          </button>
          <img
            src={logoImage}
            alt="for Do Logo"
            className="h-10 w-auto object-contain md:h-14"
          />
          <div className="w-20 md:w-32"></div>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-4 md:px-8 md:py-8">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-5">
          {/* Left: Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur-sm md:rounded-3xl md:p-10">
              <div className="mb-6 flex items-center gap-3 md:mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 md:h-12 md:w-12 md:rounded-2xl">
                  <CreditCard className="h-5 w-5 text-white md:h-6 md:w-6" />
                </div>
                <div>
                  <h2 className="text-xl text-gray-900 md:text-2xl">
                    お支払い情報
                  </h2>
                  <p className="text-xs text-gray-500 md:text-sm">
                    安全なStripe決済
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm text-gray-700 md:text-base">
                    メールアドレス
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-sm transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:text-base"
                    required
                  />
                </div>

                {/* Card Number */}
                <div>
                  <label className="mb-2 block text-sm text-gray-700 md:text-base">
                    カード番号
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(formatCardNumber(e.target.value))
                      }
                      placeholder="1234 5678 9012 3456"
                      className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 pr-12 font-mono text-sm transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:pr-14 md:text-base"
                      maxLength={19}
                      required
                    />
                    <CreditCard className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 md:h-6 md:w-6" />
                  </div>
                  <p className="mt-2 text-xs text-gray-500 md:text-sm">
                    Visa, Mastercard, Amex, JCB
                  </p>
                </div>

                {/* Expiry and CVC */}
                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="mb-2 block text-sm text-gray-700 md:text-base">
                      有効期限
                    </label>
                    <input
                      type="text"
                      value={expiryDate}
                      onChange={(e) =>
                        setExpiryDate(formatExpiryDate(e.target.value))
                      }
                      placeholder="MM/YY"
                      className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 font-mono text-sm transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:text-base"
                      maxLength={5}
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-gray-700 md:text-base">
                      CVC
                    </label>
                    <input
                      type="text"
                      value={cvc}
                      onChange={(e) =>
                        setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                      }
                      placeholder="123"
                      className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 font-mono text-sm transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:text-base"
                      maxLength={4}
                      required
                    />
                  </div>
                </div>

                {/* Cardholder Name */}
                <div>
                  <label className="mb-2 block text-sm text-gray-700 md:text-base">
                    カード名義人
                  </label>
                  <input
                    type="text"
                    value={cardholderName}
                    onChange={(e) => setCardholderName(e.target.value)}
                    placeholder="TARO YAMADA"
                    className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-sm uppercase transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:text-base"
                    required
                  />
                </div>

                {/* Security Notice */}
                <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 md:rounded-2xl md:p-5">
                  <Lock className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" />
                  <div>
                    <p className="mb-1 text-xs text-blue-900 md:text-sm">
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
                  className={`flex w-full items-center justify-center gap-3 rounded-xl py-4 text-base transition-all duration-300 md:rounded-2xl md:py-5 md:text-lg ${
                    isFormValid && !isProcessing
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:scale-[1.02] hover:from-purple-600 hover:to-pink-600 hover:shadow-xl"
                      : "cursor-not-allowed bg-gray-300 text-gray-500"
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      処理中...
                    </>
                  ) : (
                    <>
                      <Lock className="h-5 w-5" />
                      2ヶ月無料トライアルを開始
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-gray-500 md:text-sm">
                  登録することで、
                  <a
                    href="#"
                    className="text-purple-600 hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      goToTerms();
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
                      goToPrivacy();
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
            <div className="sticky top-8 rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur-sm md:rounded-3xl md:p-8">
              <h3 className="mb-6 text-lg text-gray-900 md:text-xl">
                注文内容
              </h3>

              <div className="mb-6 space-y-4 md:space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="mb-1 text-base text-gray-900 md:text-lg">
                      {currentPlan.name}
                    </p>
                    <p className="text-xs text-gray-500 md:text-sm">
                      {currentPlan.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg text-gray-900 md:text-xl">
                      {currentPlan.price}
                      <span className="text-sm text-gray-500 md:text-base">
                        {currentPlan.period}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 md:pt-6">
                  <div className="mb-3 flex items-center gap-2 md:mb-4">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    <span className="text-sm text-purple-600 md:text-base">
                      無料トライアル期間
                    </span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-gray-700 md:text-base">
                    {currentPlan.trialText}
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-4 md:pt-6">
                  <div className="mb-2 flex justify-between text-base md:text-lg">
                    <span className="text-gray-700">今日のお支払い</span>
                    <span className="text-xl text-green-600 md:text-2xl">
                      ¥0
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 md:text-sm">
                    2ヶ月の無料トライアル
                  </p>
                </div>
              </div>

              <div className="space-y-2 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 p-4 md:space-y-3 md:rounded-2xl md:p-5">
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-600 md:h-5 md:w-5" />
                  <p className="text-xs text-gray-700 md:text-sm">
                    2ヶ月すべての機能を無料で利用
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-600 md:h-5 md:w-5" />
                  <p className="text-xs text-gray-700 md:text-sm">
                    期間中いつでもキャンセル可能
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-600 md:h-5 md:w-5" />
                  <p className="text-xs text-gray-700 md:text-sm">
                    キャンセル時は料金が発生しません
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-gray-200 pt-6">
                <p className="text-center text-xs text-gray-500">
                  🔒 256ビットSSL暗号化通信
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Development Notice */}
        <div className="mt-8 rounded-2xl border-2 border-yellow-300 bg-yellow-50 p-4 text-center md:rounded-3xl md:p-6">
          <p className="mb-2 text-sm text-yellow-800 md:text-base">
            ⚠️ デモ版のお知らせ
          </p>
          <p className="text-xs text-yellow-700 md:text-sm">
            これはデモ画面です。実際の決済は行われません。テストカード番号: 4242
            4242 4242 4242
          </p>
        </div>
      </div>
    </div>
  );
}
