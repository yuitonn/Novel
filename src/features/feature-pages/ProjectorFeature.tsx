import { ArrowLeft } from "lucide-react";
import { useFeaturePage } from "./hooks/useFeaturePage";

/**
 * ProjectorFeature - プロジェクト機能の紹介ページUI
 */
export function ProjectorFeature() {
  const { handleBack, handleStart } = useFeaturePage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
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
              onClick={handleStart}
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
