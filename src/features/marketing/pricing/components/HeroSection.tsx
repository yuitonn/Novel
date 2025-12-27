import { Sparkles } from "lucide-react";

export function HeroSection() {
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
