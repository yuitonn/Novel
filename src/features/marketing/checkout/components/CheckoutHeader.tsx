import { ArrowLeft } from "lucide-react";

const logoImage = "/images/logo.png";

interface CheckoutHeaderProps {
  onBack: () => void;
}

export function CheckoutHeader({ onBack }: CheckoutHeaderProps) {
  return (
    <div className="container mx-auto px-4 pt-6 md:px-8 md:pt-8">
      <div className="mb-6 flex items-center justify-between md:mb-8">
        <button
          onClick={onBack}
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
  );
}
