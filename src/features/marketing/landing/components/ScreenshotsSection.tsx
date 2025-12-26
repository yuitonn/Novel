import { Check } from "lucide-react";
import {
  designScreenshot,
  hobbitScreenshot,
  novelScreenshot,
  projectorScreenshot,
} from "../constants";

export function ScreenshotsSection() {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-40">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center md:mb-32">
            <h3 className="mb-4 text-3xl leading-tight tracking-tight text-gray-900 md:mb-6 md:text-7xl">
              実際の画面
            </h3>
            <p className="text-lg tracking-wide text-gray-600 md:text-2xl">
              直感的で使いやすいインターフェース
            </p>
          </div>

          <div className="space-y-24 md:space-y-48">
            {/* Projector */}
            <ProjectorScreenshot />
            {/* Hobbit */}
            <HobbitScreenshot />
            {/* Design */}
            <DesignScreenshot />
            {/* Novel */}
            <NovelScreenshot />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectorScreenshot() {
  return (
    <div className="relative -mx-4 md:-mx-8 lg:-mx-20">
      <div className="absolute inset-0 -skew-y-1 transform bg-gradient-to-br from-blue-500 to-purple-600 md:-skew-y-2"></div>
      <div className="relative px-4 py-16 md:px-8 md:py-32 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-5 md:gap-12">
            <div className="text-white md:col-span-2">
              <div className="mb-4 text-4xl md:mb-6 md:text-6xl">📽️</div>
              <h4 className="mb-4 text-3xl leading-tight tracking-tight md:mb-8 md:text-6xl">
                Projector
              </h4>
              <p className="mb-6 text-base leading-relaxed text-blue-50 md:mb-10 md:text-2xl">
                プロジェクトの全体像を把握し、目標達成までの道のりを明確に。
              </p>
              <ul className="space-y-3 text-sm md:space-y-5 md:text-xl">
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-white md:h-3 md:w-3"></div>
                  プロジェクトの目標を設定
                </li>
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-white md:h-3 md:w-3"></div>
                  進行中と完了したHobbitを確認
                </li>
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-white md:h-3 md:w-3"></div>
                  達成度を可視化
                </li>
              </ul>
            </div>
            <div className="md:col-span-3">
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-white/20 blur-xl md:-inset-4 md:rounded-[3rem] md:blur-2xl"></div>
                <div className="relative transform overflow-hidden rounded-xl border-2 border-white/30 shadow-2xl transition-transform duration-500 hover:scale-105 md:rounded-3xl md:border-4">
                  <img
                    src={projectorScreenshot}
                    alt="Projector画面"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HobbitScreenshot() {
  return (
    <div className="relative px-4">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20">
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-green-200 to-blue-200 opacity-20 blur-2xl md:-inset-8 md:rounded-[4rem] md:blur-3xl"></div>
          <div className="relative transform overflow-hidden rounded-xl border border-gray-200 shadow-2xl transition-transform duration-500 hover:-rotate-0 md:-rotate-2 md:rounded-3xl">
            <img src={hobbitScreenshot} alt="Hobbit画面" className="w-full" />
          </div>
        </div>
        <div>
          <div className="mb-4 text-4xl md:mb-6 md:text-6xl">🎯</div>
          <h4 className="mb-4 text-3xl leading-tight tracking-tight text-gray-900 md:mb-8 md:text-6xl">
            Hobbit
          </h4>
          <p className="mb-6 text-base leading-relaxed text-gray-700 md:mb-10 md:text-2xl">
            4象限マトリックスでタスクを整理。ドラッグ&ドロップで直感的に移動できます。
          </p>
          <ul className="space-y-3 text-sm text-gray-600 md:space-y-5 md:text-xl">
            <li className="flex items-center gap-3 md:gap-4">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-500 md:h-8 md:w-8">
                <Check className="h-3 w-3 text-white md:h-5 md:w-5" />
              </div>
              アイゼンハワーマトリックス
            </li>
            <li className="flex items-center gap-3 md:gap-4">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-500 md:h-8 md:w-8">
                <Check className="h-3 w-3 text-white md:h-5 md:w-5" />
              </div>
              ドラッグ&ドロップ対応
            </li>
            <li className="flex items-center gap-3 md:gap-4">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-500 md:h-8 md:w-8">
                <Check className="h-3 w-3 text-white md:h-5 md:w-5" />
              </div>
              優先順位の可視化
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function DesignScreenshot() {
  return (
    <div className="relative -mx-4 md:-mx-8 lg:-mx-20">
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500"></div>
      <div className="relative px-4 py-16 md:px-8 md:py-32 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-5 md:gap-12">
            <div className="order-2 md:order-1 md:col-span-3">
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-white/20 blur-xl md:-inset-4 md:rounded-[3rem] md:blur-2xl"></div>
                <div className="relative transform overflow-hidden rounded-xl border-2 border-white/30 shadow-2xl transition-transform duration-500 hover:scale-105 md:rounded-3xl md:border-4">
                  <img
                    src={designScreenshot}
                    alt="Design画面"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 text-white md:order-2 md:col-span-2">
              <div className="mb-4 text-4xl md:mb-6 md:text-6xl">💡</div>
              <h4 className="mb-4 text-3xl leading-tight tracking-tight md:mb-8 md:text-6xl">
                Design
              </h4>
              <p className="mb-6 text-base leading-relaxed text-pink-50 md:mb-10 md:text-2xl">
                やることの粒度を小さくして、ミライに向けて設計する
              </p>
              <ul className="space-y-3 text-sm md:space-y-5 md:text-xl">
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-white md:h-3 md:w-3"></div>
                  タスクの粒度を調整
                </li>
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-white md:h-3 md:w-3"></div>
                  ミライのビジョンを描く
                </li>
                <li className="flex items-center gap-3 md:gap-4">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-white md:h-3 md:w-3"></div>
                  ステップバイステップの計画
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NovelScreenshot() {
  return (
    <div className="relative px-4">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20">
        <div className="order-2 md:order-1">
          <div className="mb-4 text-4xl md:mb-6 md:text-6xl">📖</div>
          <h4 className="mb-4 text-3xl leading-tight tracking-tight text-gray-900 md:mb-8 md:text-6xl">
            Novel
          </h4>
          <p className="mb-6 text-base leading-relaxed text-gray-700 md:mb-10 md:text-2xl">
            完了したアクションを記事として振り返り。Zenn風のMarkdownエディタで学びを記録。
          </p>
          <ul className="space-y-3 text-sm text-gray-600 md:space-y-5 md:text-xl">
            <li className="flex items-center gap-3 md:gap-4">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-purple-500 md:h-8 md:w-8">
                <Check className="h-3 w-3 text-white md:h-5 md:w-5" />
              </div>
              Markdownエディタ搭載
            </li>
            <li className="flex items-center gap-3 md:gap-4">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-purple-500 md:h-8 md:w-8">
                <Check className="h-3 w-3 text-white md:h-5 md:w-5" />
              </div>
              6種類のラベリング
            </li>
            <li className="flex items-center gap-3 md:gap-4">
              <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-purple-500 md:h-8 md:w-8">
                <Check className="h-3 w-3 text-white md:h-5 md:w-5" />
              </div>
              振り返りメモ機能
            </li>
          </ul>
        </div>
        <div className="relative order-1 md:order-2">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-purple-200 to-pink-200 opacity-20 blur-2xl md:-inset-8 md:rounded-[4rem] md:blur-3xl"></div>
          <div className="relative transform overflow-hidden rounded-xl border border-gray-200 shadow-2xl transition-transform duration-500 hover:rotate-0 md:rotate-2 md:rounded-3xl">
            <img src={novelScreenshot} alt="Novel編集画面" className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
