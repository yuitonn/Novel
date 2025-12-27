import { ArrowLeft } from "lucide-react";

interface PayPayHeaderProps {
  onBack: () => void;
}

export function PayPayHeader({ onBack }: PayPayHeaderProps) {
  return (
    <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 md:px-8 md:py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
            <span className="text-sm md:text-base">戻る</span>
          </button>
          <h1 className="text-lg text-gray-900 md:text-2xl">PayPay決済</h1>
        </div>
      </div>
    </div>
  );
}
