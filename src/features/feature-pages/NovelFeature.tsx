import { ArrowLeft } from "lucide-react";
import { useFeaturePage } from "./hooks/useFeaturePage";

/**
 * NovelFeature - レジリエンス機能の紹介ページUI
 */
export function NovelFeature() {
  const { handleBack, handleStart } = useFeaturePage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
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
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500">
              <span className="text-3xl text-white">📖</span>
            </div>
            <h1 className="mb-6 text-5xl text-gray-900">Novel</h1>
            <p className="text-2xl text-gray-700">
              やったことを見る、新しい形のペリリア
            </p>
          </div>

          <div className="mb-12 rounded-3xl border border-purple-100 bg-white p-12 shadow-lg">
            <h2 className="mb-8 text-3xl text-gray-900">
              レジリエンスを強化する
            </h2>
            <p className="mb-8 text-xl text-gray-700">
              成功には「不確実性がもたらす意欲を低減する『レジリエンス』を強化する」必要がある。
              <br />
              「物事の捉え方を変えるためのレンズ」を意図的に使い分ける。
            </p>

            <h3 className="mb-6 text-2xl text-gray-900">
              やったことに対するラベリング
            </h3>
            <div className="mb-8 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-green-300 bg-green-100 p-4 text-center text-green-800">
                学んだ
              </div>
              <div className="rounded-xl border border-orange-300 bg-orange-100 p-4 text-center text-orange-800">
                挑戦
              </div>
              <div className="rounded-xl border border-pink-300 bg-pink-100 p-4 text-center text-pink-800">
                リトライ
              </div>
              <div className="rounded-xl border border-blue-300 bg-blue-100 p-4 text-center text-blue-800">
                分析
              </div>
              <div className="rounded-xl border border-purple-300 bg-purple-100 p-4 text-center text-purple-800">
                達成
              </div>
              <div className="rounded-xl border border-yellow-300 bg-yellow-100 p-4 text-center text-yellow-800">
                感謝
              </div>
            </div>

            <div className="rounded-r-2xl border-l-4 border-yellow-400 bg-yellow-50 p-8">
              <p className="mb-2 text-xl text-gray-800">
                失敗にストレスを感じるのではなく...
              </p>
              <p className="text-2xl text-yellow-600">
                ↓ 新しい形のラベリングで向き合う
              </p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleStart}
              className="inline-flex items-center gap-3 rounded-full bg-purple-600 px-12 py-5 text-xl text-white transition-all duration-300 hover:scale-105 hover:bg-purple-700"
            >
              <span>はじめる</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
