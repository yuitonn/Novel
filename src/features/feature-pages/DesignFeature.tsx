import { ArrowLeft } from "lucide-react";
import { useFeaturePage } from "./hooks/useFeaturePage";

/**
 * DesignFeature - タスク設計機能の紹介ページUI
 */
export function DesignFeature() {
  const { handleBack, handleStart } = useFeaturePage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={handleBack}
          className="mb-12 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>戻る</span>
        </button>

        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-500">
              <span className="text-3xl text-white">💡</span>
            </div>
            <h1 className="mb-6 text-5xl text-gray-900">Design</h1>
            <p className="text-2xl text-gray-700">やることの粒度を小さくする</p>
          </div>

          <div className="mb-12 rounded-3xl border border-pink-100 bg-white p-12 shadow-lg">
            <h2 className="mb-8 text-3xl text-gray-900">
              各タスクの具体を定義
            </h2>
            <div className="mb-8 space-y-6 text-xl text-gray-700">
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-2xl text-pink-500">•</span>
                <p>どういう手順なのか</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-2xl text-pink-500">•</span>
                <p>達成のための条件は何か</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-2xl text-pink-500">•</span>
                <p>疑問や不明点はあるのか</p>
              </div>
            </div>

            <div className="rounded-r-2xl border-l-4 border-yellow-400 bg-yellow-50 p-8">
              <p className="mb-2 text-xl text-gray-800">
                行動する際に何をやればいいかわからない...
              </p>
              <p className="text-2xl text-yellow-600">
                ↓ ミライに向けて設計する！
              </p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleStart}
              className="inline-flex items-center gap-3 rounded-full bg-pink-600 px-12 py-5 text-xl text-white transition-all duration-300 hover:scale-105 hover:bg-pink-700"
            >
              <span>はじめる</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
