import { Sparkles } from "lucide-react";

export function FreeTrialNotice() {
  return (
    <div className="mb-8 rounded-2xl border-2 border-purple-300 bg-gradient-to-r from-purple-100 to-pink-100 p-6 md:rounded-3xl md:p-8">
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white md:h-16 md:w-16">
          <Sparkles className="h-6 w-6 text-purple-600 md:h-8 md:w-8" />
        </div>
        <div className="flex-1">
          <h4 className="mb-2 text-lg text-gray-900 md:text-xl">
            2ヶ月無料トライアル
          </h4>
          <p className="text-sm leading-relaxed text-gray-700 md:text-base">
            今すぐ登録すると、2ヶ月すべての機能を無料でお試しいただけます。トライアル期間中はいつでもキャンセル可能で、料金は一切発生しません。
          </p>
        </div>
      </div>
    </div>
  );
}
