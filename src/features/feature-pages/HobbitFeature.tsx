import { ArrowLeft } from "lucide-react";
import { useFeaturePage } from "./hooks/useFeaturePage";

/**
 * HobbitFeature - 習慣管理機能の紹介ページUI
 */
export function HobbitFeature() {
  const { handleBack, handleStart } = useFeaturePage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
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
              onClick={handleStart}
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
