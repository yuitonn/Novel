import { ArrowLeft } from "lucide-react";
import { useAppNavigation } from "../../hooks/useAppNavigation";

/**
 * ProjectorPage - プロジェクト機能の紹介ページ
 * Requirements: 6.1, 6.5, 6.6
 */
export function ProjectorPage() {
  const { goToLanding, goToAuth } = useAppNavigation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={goToLanding}
          className="mb-12 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>戻る</span>
        </button>

        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500">
              <span className="text-3xl text-white">📽️</span>
            </div>
            <h1 className="mb-6 text-5xl text-gray-900">Projector</h1>
            <p className="text-2xl text-gray-700">
              プロジェクト単位で全容を把握し、常にミライ像を映し出して意識する
            </p>
          </div>

          <div className="mb-12 rounded-3xl border border-blue-100 bg-white p-12 shadow-lg">
            <h2 className="mb-8 text-3xl text-gray-900">
              この機能でできること
            </h2>
            <div className="space-y-6 text-xl text-gray-700">
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-2xl text-blue-500">✓</span>
                <p>プロジェクトごとに目標を明確化</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-2xl text-blue-500">✓</span>
                <p>「何のために」を常に意識できる</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 text-2xl text-blue-500">✓</span>
                <p>迷いがなくなり、モチベーションが続く</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => goToAuth("signup")}
              className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-12 py-5 text-xl text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700"
            >
              <span>はじめる</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * HobbitPage - 習慣管理機能の紹介ページ
 * Requirements: 6.2, 6.5, 6.6
 */
export function HobbitPage() {
  const { goToLanding, goToAuth } = useAppNavigation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={goToLanding}
          className="mb-12 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>戻る</span>
        </button>

        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500">
              <span className="text-3xl text-white">🎯</span>
            </div>
            <h1 className="mb-6 text-5xl text-gray-900">Hobbit</h1>
            <p className="text-2xl text-gray-700">
              習慣のための習慣。アイゼンハワーマトリックスで整理し、「趣味」のように習慣化する
            </p>
          </div>

          <div className="mb-12 rounded-3xl border border-green-100 bg-white p-12 shadow-lg">
            <h2 className="mb-8 text-3xl text-gray-900">4象限マトリックス</h2>
            <div className="mb-8 grid grid-cols-2 gap-6">
              <div className="rounded-2xl border-2 border-pink-200 bg-pink-50 p-6">
                <h3 className="mb-2 text-xl text-pink-800">Design</h3>
                <p className="text-gray-700">重要で緊急ではない</p>
              </div>
              <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-6">
                <h3 className="mb-2 text-xl text-blue-800">Action</h3>
                <p className="text-gray-700">重要で緊急</p>
              </div>
              <div className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-6">
                <h3 className="mb-2 text-xl text-purple-800">Hold or delete</h3>
                <p className="text-gray-700">重要ではなく緊急ではない</p>
              </div>
              <div className="rounded-2xl border-2 border-yellow-200 bg-yellow-50 p-6">
                <h3 className="mb-2 text-xl text-yellow-800">
                  Leave or Action
                </h3>
                <p className="text-gray-700">重要ではないが緊急</p>
              </div>
            </div>
            <p className="text-xl text-gray-700">
              タスクを4つの象限に分けることで、何に集中すべきかが明確になります
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={() => goToAuth("signup")}
              className="inline-flex items-center gap-3 rounded-full bg-green-600 px-12 py-5 text-xl text-white transition-all duration-300 hover:scale-105 hover:bg-green-700"
            >
              <span>はじめる</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * DesignPage - タスク設計機能の紹介ページ
 * Requirements: 6.3, 6.5, 6.6
 */
export function DesignPage() {
  const { goToLanding, goToAuth } = useAppNavigation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={goToLanding}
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
              onClick={() => goToAuth("signup")}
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

/**
 * NovelFeaturePage - レジリエンス機能の紹介ページ
 * Requirements: 6.4, 6.5, 6.6
 */
export function NovelFeaturePage() {
  const { goToLanding, goToAuth } = useAppNavigation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={goToLanding}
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
              onClick={() => goToAuth("signup")}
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
