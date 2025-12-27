const logoImage = "/images/logo.png";

interface PricingHeaderProps {
  onBack: () => void;
}

export function PricingHeader({ onBack }: PricingHeaderProps) {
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
