import React from 'react';
import { ArrowLeft } from 'lucide-react';

// 画像パスを定数として定義（ローカル開発用）
const logoImage = '/images/logo.png';

interface FeaturePageProps {
  onBack: () => void;
  onGetStarted: () => void;
}

export function ProjectorPage({ onBack, onGetStarted }: FeaturePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>戻る</span>
        </button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl text-white">📽️</span>
            </div>
            <h1 className="text-5xl mb-6 text-gray-900">Projector</h1>
            <p className="text-2xl text-gray-700">プロジェクト単位で全容を把握し、常にミライ像を映し出して意識する</p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-lg border border-blue-100 mb-12">
            <h2 className="text-3xl mb-8 text-gray-900">この機能でできること</h2>
            <div className="space-y-6 text-xl text-gray-700">
              <div className="flex items-start gap-4">
                <span className="text-blue-500 text-2xl flex-shrink-0">✓</span>
                <p>プロジェクトごとに目標を明確化</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-blue-500 text-2xl flex-shrink-0">✓</span>
                <p>「何のために」を常に意識できる</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-blue-500 text-2xl flex-shrink-0">✓</span>
                <p>迷いがなくなり、モチベーションが続く</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={onGetStarted}
              className="inline-flex items-center gap-3 px-12 py-5 bg-blue-600 text-white rounded-full text-xl hover:bg-blue-700 transition-all duration-300 hover:scale-105"
            >
              <span>はじめる</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HobbitPage({ onBack, onGetStarted }: FeaturePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>戻る</span>
        </button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl text-white">🎯</span>
            </div>
            <h1 className="text-5xl mb-6 text-gray-900">Hobbit</h1>
            <p className="text-2xl text-gray-700">習慣のための習慣。アイゼンハワーマトリックスで整理し、「趣味」のように習慣化する</p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-lg border border-green-100 mb-12">
            <h2 className="text-3xl mb-8 text-gray-900">4象限マトリックス</h2>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-pink-50 border-2 border-pink-200 rounded-2xl p-6">
                <h3 className="text-xl mb-2 text-pink-800">Design</h3>
                <p className="text-gray-700">重要で緊急ではない</p>
              </div>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
                <h3 className="text-xl mb-2 text-blue-800">Action</h3>
                <p className="text-gray-700">重要で緊急</p>
              </div>
              <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-6">
                <h3 className="text-xl mb-2 text-purple-800">Hold or delete</h3>
                <p className="text-gray-700">重要ではなく緊急ではない</p>
              </div>
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6">
                <h3 className="text-xl mb-2 text-yellow-800">Leave or Action</h3>
                <p className="text-gray-700">重要ではないが緊急</p>
              </div>
            </div>
            <p className="text-xl text-gray-700">
              タスクを4つの象限に分けることで、何に集中すべきかが明確になります
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={onGetStarted}
              className="inline-flex items-center gap-3 px-12 py-5 bg-green-600 text-white rounded-full text-xl hover:bg-green-700 transition-all duration-300 hover:scale-105"
            >
              <span>はじめる</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DesignPage({ onBack, onGetStarted }: FeaturePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>戻る</span>
        </button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl text-white">💡</span>
            </div>
            <h1 className="text-5xl mb-6 text-gray-900">Design</h1>
            <p className="text-2xl text-gray-700">やることの粒度を小さくする</p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-lg border border-pink-100 mb-12">
            <h2 className="text-3xl mb-8 text-gray-900">各タスクの具体を定義</h2>
            <div className="space-y-6 text-xl text-gray-700 mb-8">
              <div className="flex items-start gap-4">
                <span className="text-pink-500 text-2xl flex-shrink-0">•</span>
                <p>どういう手順なのか</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-pink-500 text-2xl flex-shrink-0">•</span>
                <p>達成のための条件は何か</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-pink-500 text-2xl flex-shrink-0">•</span>
                <p>疑問や不明点はあるのか</p>
              </div>
            </div>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-8 rounded-r-2xl">
              <p className="text-xl text-gray-800 mb-2">
                行動する際に何をやればいいかわからない...
              </p>
              <p className="text-2xl text-yellow-600">
                ↓ ミライに向けて設計する！
              </p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={onGetStarted}
              className="inline-flex items-center gap-3 px-12 py-5 bg-pink-600 text-white rounded-full text-xl hover:bg-pink-700 transition-all duration-300 hover:scale-105"
            >
              <span>はじめる</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NovelFeaturePage({ onBack, onGetStarted }: FeaturePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>戻る</span>
        </button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl text-white">📖</span>
            </div>
            <h1 className="text-5xl mb-6 text-gray-900">Novel</h1>
            <p className="text-2xl text-gray-700">やったことを見る、新しい形のペリリア</p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-lg border border-purple-100 mb-12">
            <h2 className="text-3xl mb-8 text-gray-900">レジリエンスを強化する</h2>
            <p className="text-xl text-gray-700 mb-8">
              成功には「不確実性がもたらす意欲を低減する『レジリエンス』を強化する」必要がある。<br />
              「物事の捉え方を変えるためのレンズ」を意図的に使い分ける。
            </p>

            <h3 className="text-2xl mb-6 text-gray-900">やったことに対するラベリング</h3>
            <div className="grid grid-cols-3 gap-3 mb-8">
              <div className="bg-green-100 border border-green-300 rounded-xl p-4 text-center text-green-800">
                学んだ
              </div>
              <div className="bg-orange-100 border border-orange-300 rounded-xl p-4 text-center text-orange-800">
                挑戦
              </div>
              <div className="bg-pink-100 border border-pink-300 rounded-xl p-4 text-center text-pink-800">
                リトライ
              </div>
              <div className="bg-blue-100 border border-blue-300 rounded-xl p-4 text-center text-blue-800">
                分析
              </div>
              <div className="bg-purple-100 border border-purple-300 rounded-xl p-4 text-center text-purple-800">
                達成
              </div>
              <div className="bg-yellow-100 border border-yellow-300 rounded-xl p-4 text-center text-yellow-800">
                感謝
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-8 rounded-r-2xl">
              <p className="text-xl text-gray-800 mb-2">
                失敗にストレスを感じるのではなく...
              </p>
              <p className="text-2xl text-yellow-600">
                ↓ 新しい形のラベリングで向き合う
              </p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={onGetStarted}
              className="inline-flex items-center gap-3 px-12 py-5 bg-purple-600 text-white rounded-full text-xl hover:bg-purple-700 transition-all duration-300 hover:scale-105"
            >
              <span>はじめる</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
