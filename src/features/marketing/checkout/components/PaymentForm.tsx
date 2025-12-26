import { CreditCard, Lock } from "lucide-react";
import type { useCheckout } from "../hooks/useCheckout";

interface PaymentFormProps {
  checkout: ReturnType<typeof useCheckout>;
}

export function PaymentForm({ checkout }: PaymentFormProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur-sm md:rounded-3xl md:p-10">
      <div className="mb-6 flex items-center gap-3 md:mb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 md:h-12 md:w-12 md:rounded-2xl">
          <CreditCard className="h-5 w-5 text-white md:h-6 md:w-6" />
        </div>
        <div>
          <h2 className="text-xl text-gray-900 md:text-2xl">お支払い情報</h2>
          <p className="text-xs text-gray-500 md:text-sm">安全なStripe決済</p>
        </div>
      </div>

      <form onSubmit={checkout.handleSubmit} className="space-y-5 md:space-y-6">
        <EmailField value={checkout.email} onChange={checkout.setEmail} />

        <CardNumberField
          value={checkout.cardNumber}
          onChange={checkout.setCardNumber}
        />

        <div className="grid grid-cols-2 gap-4 md:gap-6">
          <ExpiryField
            value={checkout.expiryDate}
            onChange={checkout.setExpiryDate}
          />
          <CvcField value={checkout.cvc} onChange={checkout.setCvc} />
        </div>

        <CardholderField
          value={checkout.cardholderName}
          onChange={checkout.setCardholderName}
        />

        <SecurityNotice />

        <SubmitButton
          isValid={checkout.isFormValid}
          isProcessing={checkout.isProcessing}
        />

        <TermsNotice
          onTermsClick={checkout.goToTerms}
          onPrivacyClick={checkout.goToPrivacy}
        />
      </form>
    </div>
  );
}

function EmailField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-gray-700 md:text-base">
        メールアドレス
      </label>
      <input
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="you@example.com"
        className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-sm transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:text-base"
        required
      />
    </div>
  );
}

function CardNumberField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-gray-700 md:text-base">
        カード番号
      </label>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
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
  );
}

function ExpiryField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-gray-700 md:text-base">
        有効期限
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="MM/YY"
        className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 font-mono text-sm transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:text-base"
        maxLength={5}
        required
      />
    </div>
  );
}

function CvcField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-gray-700 md:text-base">
        CVC
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="123"
        className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 font-mono text-sm transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:text-base"
        maxLength={4}
        required
      />
    </div>
  );
}

function CardholderField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-gray-700 md:text-base">
        カード名義人
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="TARO YAMADA"
        className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-sm uppercase transition-colors focus:border-purple-500 focus:outline-none md:rounded-2xl md:px-5 md:py-4 md:text-base"
        required
      />
    </div>
  );
}

function SecurityNotice() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 md:rounded-2xl md:p-5">
      <Lock className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" />
      <div>
        <p className="mb-1 text-xs text-blue-900 md:text-sm">安全な決済</p>
        <p className="text-xs text-blue-700">
          お支払い情報は暗号化され、Stripeによって安全に処理されます。当社はカード情報を保存しません。
        </p>
      </div>
    </div>
  );
}

function SubmitButton({
  isValid,
  isProcessing,
}: {
  isValid: boolean;
  isProcessing: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={!isValid || isProcessing}
      className={`flex w-full items-center justify-center gap-3 rounded-xl py-4 text-base transition-all duration-300 md:rounded-2xl md:py-5 md:text-lg ${
        isValid && !isProcessing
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
  );
}

function TermsNotice({
  onTermsClick,
  onPrivacyClick,
}: {
  onTermsClick: () => void;
  onPrivacyClick: () => void;
}) {
  return (
    <p className="text-center text-xs text-gray-500 md:text-sm">
      登録することで、
      <a
        href="#"
        className="text-purple-600 hover:underline"
        onClick={(e) => {
          e.preventDefault();
          onTermsClick();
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
          onPrivacyClick();
        }}
      >
        プライバシーポリシー
      </a>
      に同意したものとみなされます。
    </p>
  );
}
