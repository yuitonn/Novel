import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

// 画像パスを定数として定義（ローカル開発用）
const logoImage = "/images/logo.png";
const projectorScreenshot = "/images/projector.png";
const hobbitScreenshot = "/images/hobbit.png";
const novelScreenshot = "/images/novels.png";
const designScreenshot = "/images/design.png";
const heroImage = "/images/hero.png";

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin?: () => void;
  onViewFeature?: (
    feature: "projector" | "hobbit" | "design" | "novel"
  ) => void;
  onViewTerms?: () => void;
  onViewPrivacy?: () => void;
}

export function LandingPage({
  onGetStarted,
  onLogin,
  onViewFeature,
  onViewTerms,
  onViewPrivacy,
}: LandingPageProps) {
  const [selectedPrinciple, setSelectedPrinciple] = useState<number | null>(0);
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  const principles = [
    {
      num: "01",
      text: "捉え方を変える",
      color: "bg-purple-500",
      en: "Reframe",
      feature: "Projector",
      featureEmoji: "📽️",
      description: "このプロジェクトでは何を達成したいのか？",
      solution: "プロジェクトごとにやることを整理し、Doを定義する",
      details: [
        "1週間のタスクを頑張れるようになりたい",
        "エンジニアとして成長したい",
        "参加している開発案件に貢献したい",
        "運営をやりこなせるように全体を見たい",
        "ミライのために勉強を頑張りたい",
      ],
    },
    {
      num: "02",
      text: "新たなリスクに備える",
      color: "bg-pink-500",
      en: "Prime",
      feature: "Hobbit",
      featureEmoji: "🎯",
      description: "成功には「不思議な習慣」が必要である",
      solution: '"やること"に着手するまでをテンプレ化',
      details: [
        "いつも決まった座席に座る",
        "同じ服を何着も持っている",
        'ある側面の不確実性を減らすことで、他の側面での不確実性を許容できる"余裕"を持つ',
        "実際に何をする必要があるのか？",
        "アイゼンハワーマトリックスで整理",
      ],
    },
    {
      num: "03",
      text: "何らかの行動を起こす",
      color: "bg-blue-500",
      en: "Act",
      feature: "Design",
      featureEmoji: "💡",
      description: "やることの粒度を小さくする",
      solution: "タスクを細分化し、最初の一歩を明確にする",
      details: [
        "大きなタスクを小さく分解",
        "次に何をすべきか明確にする",
        "着手しやすい状態を作る",
        "ステップバイステップで進める",
        "進捗を可視化する",
      ],
    },
    {
      num: "04",
      text: "自分自身を保つ",
      color: "bg-orange-500",
      en: "Sustain",
      feature: "Novel",
      featureEmoji: "📖",
      description: "振り返りでレジリエンスを強化",
      solution: "新しい形のラベリングで向き合う",
      details: [
        "達成したことを記録",
        "学んだことを言語化",
        "挑戦を称賛する",
        "失敗から学ぶ",
        "成長を実感する",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-6">
        {/* Curved bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 bg-white"
          style={{
            clipPath: "ellipse(75% 100% at 50% 100%)",
          }}
        ></div>

        {/* Hero Image - Background (behind content) */}
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-0 hidden w-[60%] lg:block">
          <div className="relative flex h-full items-start justify-end pr-8 pt-40">
            <div className="relative w-full max-w-3xl">
              <div className="absolute -inset-8 rounded-[4rem] bg-purple-200/30 blur-3xl"></div>
              <div className="relative overflow-hidden rounded-3xl border-4 border-purple-200/40 opacity-85 shadow-2xl backdrop-blur-sm">
                <img
                  src={heroImage}
                  alt="Novel App Interface"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-8xl container relative z-10 mx-auto px-4 pb-32 pt-8 md:px-8 md:pb-56">
          <nav className="mb-20 flex items-center justify-between md:mb-40">
            <div className="flex items-center gap-3">
              <img
                src={logoImage}
                alt="Novel Logo"
                className="h-10 w-auto object-contain md:h-16"
              />
            </div>
            <button
              onClick={onLogin}
              className="rounded-full border-2 border-purple-200 bg-white/80 px-4 py-2 text-sm tracking-wide text-purple-600 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:shadow-md md:px-8 md:py-4 md:text-xl"
            >
              ログイン
            </button>
          </nav>

          <div className="relative z-10">
            <div>
              {/* Left: Text Content */}
              <div>
                <h1 className="mb-1 max-w-5xl text-4xl leading-[1.2] tracking-tight text-gray-900">
                  未知への恐怖を、
                </h1>
                <h1 className="mb-6 max-w-5xl text-5xl leading-[1.2] tracking-tight text-gray-900">
                  既知の安心に。
                </h1>
                <p className="textxl mb-12 max-w-3xl leading-relaxed tracking-wide text-gray-700">
                  学生やフリーランスのための
                  <br className="md:hidden" />
                  新時代の
                  <br className="hidden md:inline" />
                  タスク管理アプリ
                </p>
                <button
                  onClick={onGetStarted}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3 text-base tracking-wide text-white shadow-lg transition-all hover:scale-105 hover:shadow-2xl md:gap-3 md:px-16 md:py-6 md:text-xl"
                >
                  今すぐはじめる
                  <ArrowRight className="h-5 w-5 md:h-6 md:w-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Problems */}
      <section className="bg-white py-20 md:py-40">
        <div className="container mx-auto max-w-5xl px-4 md:px-8">
          <div className="mb-12 text-center md:mb-20">
            <h2 className="mb-8 text-3xl leading-[1.15] tracking-tight text-gray-900 md:mb-16 md:text-6xl">
              こんな悩み、
              <br />
              ありませんか？
            </h2>
          </div>

          <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-purple-50 to-pink-50 p-6 text-center md:p-14">
            <p className="mb-6 text-sm uppercase tracking-wide text-purple-500 md:mb-8 md:text-base">
              よくあるモヤモヤ
            </p>
            <div className="grid grid-cols-1 gap-4 text-base text-gray-800 md:grid-cols-2 md:gap-6 md:text-xl">
              <div className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm md:p-6">
                何すればいいかわからない
              </div>
              <div className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm md:p-6">
                やる気にならない...
              </div>
              <div className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm md:p-6">
                他のことで気が逸れる
              </div>
              <div className="rounded-2xl bg-white/60 p-4 backdrop-blur-sm md:p-6">
                何やったっけ
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Core Problem */}
      <section className="relative overflow-hidden bg-gray-900 py-20 md:py-40">
        {/* Curved top and bottom */}
        <div
          className="absolute left-0 right-0 top-0 h-16 bg-white md:h-32"
          style={{
            clipPath: "ellipse(75% 100% at 50% 0%)",
          }}
        ></div>
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-pink-50 md:h-32"
          style={{
            clipPath: "ellipse(75% 100% at 50% 100%)",
          }}
        ></div>

        <div className="container mx-auto px-4 py-12 md:px-8 md:py-24">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-8 text-lg tracking-wide text-gray-400 md:mb-16 md:text-3xl">
              つまるところ、
            </p>
            <div className="mb-12 inline-block rounded-2xl bg-white/10 px-6 py-3 backdrop-blur-sm md:mb-24 md:rounded-3xl md:px-14 md:py-7">
              <p className="text-2xl tracking-tight text-white md:text-5xl">
                なんかやる気が出ない
              </p>
            </div>

            <div className="mb-12 md:mb-24">
              <h2
                className="mb-8 text-5xl leading-none tracking-tighter md:mb-16 md:text-8xl lg:text-9xl"
                style={{
                  background:
                    "linear-gradient(135deg, #A855F7 0%, #EC4899 50%, #F97316 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                未知への恐怖
              </h2>
            </div>

            <p className="mx-auto max-w-3xl px-4 text-lg leading-[1.6] tracking-wide text-gray-300 md:text-3xl">
              やることの全容が見えない。
              <br />
              だから後回しにしたくなる。
              <br />
              けど、それが気がかりで...
              <br />
              他のやることにも影響する。
            </p>
          </div>
        </div>
      </section>

      {/* Section: Solution */}
      <section className="bg-gray-50 pb-24 pt-32 md:pb-40 md:pt-56">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 text-center md:mb-24">
              <a
                href="https://hbr.org/2022/07/how-to-overcome-your-fear-of-the-unknown"
                target="_blank"
              >
                <div className="mb-12 inline-flex flex-col items-center gap-2 rounded-full bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-3 shadow-lg md:mb-20 md:flex-row md:gap-4 md:px-10 md:py-5">
                  <span className="text-xs uppercase tracking-widest text-white opacity-60 md:text-sm">
                    Based on
                  </span>
                  <div className="hidden h-6 w-px bg-white/20 md:block"></div>
                  <span className="text-sm tracking-wide text-white md:text-lg">
                    Harvard Business Review
                  </span>
                </div>
              </a>
              <h3 className="mb-4 text-xl leading-[1.2] tracking-tight text-gray-900 md:mb-6 md:text-3xl">
                <span className="pr-1 text-2xl md:text-5xl">未知への恐怖</span>
                を克服する
              </h3>
              <h3 className="mb-3 text-xl leading-[1.2] tracking-tight text-gray-900 md:mb-6 md:text-3xl">
                4つの原則
              </h3>
              <a
                href="https://hbr.org/2022/07/how-to-overcome-your-fear-of-the-unknown"
                target="_blank"
              >
                <p className="text-sm tracking-wide text-gray-500 md:text-base">
                  Fear of the Unknown: How to Overcome It
                </p>
              </a>
            </div>

            <div className="mb-12 grid grid-cols-1 gap-4 md:mb-20 md:grid-cols-2 md:gap-6">
              {principles.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border-2 border-gray-100 bg-white p-6 transition-all duration-300 hover:shadow-xl md:rounded-3xl md:p-12"
                >
                  <div className="mb-4 flex items-center gap-3 md:mb-6 md:gap-4">
                    <div
                      className={`${item.color} rounded-full px-3 py-1 text-sm text-white md:px-4 md:py-2 md:text-base`}
                    >
                      {item.num}
                    </div>
                    <span className="text-xs uppercase tracking-wider text-gray-500 md:text-sm">
                      {item.en}
                    </span>
                  </div>
                  <p className="text-xl leading-tight tracking-tight text-gray-900 md:text-3xl">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center md:mt-32">
              <p className="mb-12 text-2xl tracking-tight text-gray-900 md:mb-24 md:text-4xl">
                これを実現するアプリが
              </p>
              <div className="inline-block rounded-3xl bg-white px-12 py-10 shadow-2xl md:px-24 md:py-20">
                <img src={logoImage} alt="Novel" className="h-16 md:h-28" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: App Screenshots */}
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
              {/* Projector - Full width with gradient bg */}
              <div className="relative -mx-4 md:-mx-8 lg:-mx-20">
                <div className="absolute inset-0 -skew-y-1 transform bg-gradient-to-br from-blue-500 to-purple-600 md:-skew-y-2"></div>
                <div className="relative px-4 py-16 md:px-8 md:py-32 lg:px-20">
                  <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-5 md:gap-12">
                      <div className="text-white md:col-span-2">
                        <div className="mb-4 text-4xl md:mb-6 md:text-6xl">
                          📽️
                        </div>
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

              {/* Hobbit - Angled layout */}
              <div className="relative px-4">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20">
                  <div className="relative">
                    <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-green-200 to-blue-200 opacity-20 blur-2xl md:-inset-8 md:rounded-[4rem] md:blur-3xl"></div>
                    <div className="relative transform overflow-hidden rounded-xl border border-gray-200 shadow-2xl transition-transform duration-500 hover:-rotate-0 md:-rotate-2 md:rounded-3xl">
                      <img
                        src={hobbitScreenshot}
                        alt="Hobbit画面"
                        className="w-full"
                      />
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

              {/* Design - Full width dark bg */}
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
                        <div className="mb-4 text-4xl md:mb-6 md:text-6xl">
                          💡
                        </div>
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

              {/* Novel - Angled opposite */}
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
                      <img
                        src={novelScreenshot}
                        alt="Novel編集画面"
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Features Grid */}
      <section className="bg-gray-50 pb-12 pt-32 md:pb-16 md:pt-56">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-7xl">
            <h3 className="mb-12 text-center text-3xl tracking-tight text-gray-900 md:mb-24 md:text-6xl">
              4つの原則を機能で
            </h3>

            <div className="mb-12 grid grid-cols-1 gap-4 md:mb-16 md:grid-cols-2 md:gap-6">
              {principles.map((principle, index) => (
                <button
                  key={index}
                  className={`w-full rounded-2xl border-2 bg-white p-8 text-left transition-all duration-300 md:rounded-3xl md:p-14 ${
                    selectedFeature === index
                      ? `${principle.color.replace("bg-", "border-")} scale-[1.02] shadow-2xl`
                      : "border-gray-100 hover:scale-[1.02] hover:shadow-xl"
                  }`}
                  onClick={() =>
                    setSelectedFeature(selectedFeature === index ? null : index)
                  }
                >
                  <div className="mb-4 flex items-center gap-3 md:mb-6 md:gap-4">
                    <div
                      className={`${principle.color} rounded-full px-3 py-1.5 text-sm text-white md:px-4 md:py-2 md:text-base`}
                    >
                      {principle.num}
                    </div>
                    <span className="text-xs uppercase tracking-wider text-gray-500 md:text-sm">
                      {principle.en}
                    </span>
                  </div>
                  <p className="mb-0 text-xl leading-tight tracking-tight text-gray-900 md:text-3xl">
                    {principle.text}
                  </p>
                </button>
              ))}
            </div>

            {/* Feature explanation panel */}
            {selectedFeature !== null && (
              <div className="mb-20 transform rounded-2xl border-2 border-gray-100 bg-white p-8 shadow-2xl transition-all duration-500 md:mb-40 md:rounded-[3rem] md:p-16">
                <div className="mx-auto max-w-5xl">
                  {/* Header */}
                  <div className="mb-8 flex flex-col items-start gap-4 border-b-2 border-gray-100 pb-6 md:mb-12 md:flex-row md:items-center md:gap-6 md:pb-8">
                    <div className="text-5xl md:text-7xl">
                      {principles[selectedFeature].featureEmoji}
                    </div>
                    <div>
                      <div className="mb-1 text-xs uppercase tracking-wider text-gray-500 md:mb-2 md:text-sm">
                        {principles[selectedFeature].en} → Solution
                      </div>
                      <h4 className="text-3xl tracking-tight text-gray-900 md:text-5xl">
                        {principles[selectedFeature].feature}
                      </h4>
                    </div>
                  </div>

                  {/* Content based on principle */}
                  {selectedFeature === 0 && (
                    <>
                      <p className="mb-4 text-2xl leading-relaxed text-gray-700">
                        このプロジェクトでは何を達成したいのか？
                      </p>
                      <div className="mt-6 space-y-2 text-lg text-gray-600">
                        <p className="mb-4">例えば...</p>
                        <ul className="space-y-3">
                          {principles[selectedFeature].details.map(
                            (detail, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <span className="mt-1 text-purple-500">•</span>
                                <span>{detail}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                      <div className="mt-10 rounded-3xl border-2 border-purple-200 bg-purple-50 p-8">
                        <p className="text-center text-2xl leading-relaxed text-gray-900">
                          {principles[selectedFeature].solution}
                        </p>
                      </div>
                    </>
                  )}

                  {selectedFeature === 1 && (
                    <>
                      <p className="mb-4 text-2xl leading-relaxed text-gray-700">
                        成功には「不思議な習慣」が必要である
                      </p>
                      <div className="mt-6 space-y-4 text-lg text-gray-600">
                        <ul className="mb-6 space-y-3">
                          {principles[selectedFeature].details
                            .slice(0, 2)
                            .map((detail, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <span className="mt-1 text-pink-500">•</span>
                                <span>{detail}</span>
                              </li>
                            ))}
                        </ul>
                        <p className="leading-relaxed">
                          {principles[selectedFeature].details[2]}
                        </p>
                        <p className="mt-4 text-xl">
                          {principles[selectedFeature].details[3]}
                        </p>
                        <p className="text-xl text-pink-600">
                          → {principles[selectedFeature].details[4]}
                        </p>
                      </div>
                      <div className="mt-10 rounded-3xl border-2 border-pink-200 bg-pink-50 p-8">
                        <p className="text-center text-2xl leading-relaxed text-gray-900">
                          {principles[selectedFeature].solution}
                        </p>
                      </div>
                    </>
                  )}

                  {selectedFeature === 2 && (
                    <>
                      <p className="mb-4 text-2xl leading-relaxed text-gray-700">
                        「やることの粒度を小さくする」
                      </p>
                      <p className="mb-8 text-xl leading-relaxed text-gray-700">
                        少しずつ始めるほうが効果的で、不安も少ない
                      </p>
                      <div className="mb-8 rounded-3xl border-2 border-yellow-300 bg-yellow-50 p-10">
                        <p className="text-center text-3xl leading-relaxed text-gray-900">
                          各タスクの具体を定義
                        </p>
                      </div>
                      <ul className="mb-10 space-y-3 text-lg text-gray-600">
                        <li className="flex items-start gap-3">
                          <span className="mt-1 text-blue-500">•</span>
                          <span>どういう手順なのか</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="mt-1 text-blue-500">•</span>
                          <span>達成のための条件は何か</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="mt-1 text-blue-500">•</span>
                          <span>疑問や不明点はあるのか</span>
                        </li>
                      </ul>
                      <div className="rounded-3xl border-2 border-blue-200 bg-blue-50 p-8">
                        <p className="text-center text-2xl leading-relaxed text-gray-900">
                          {principles[selectedFeature].solution}
                        </p>
                      </div>
                    </>
                  )}

                  {selectedFeature === 3 && (
                    <>
                      <p className="mb-4 text-2xl leading-relaxed text-gray-700">
                        成功には「不確実性がもたらす苦立ちを処理する必要」がある
                      </p>
                      <p className="mb-6 text-xl leading-relaxed text-gray-700">
                        物事の捉え方を変えるための「レンズ」
                      </p>
                      <ul className="mb-10 space-y-3 text-lg text-gray-600">
                        <li className="flex items-start gap-3">
                          <span className="mt-1 text-orange-500">•</span>
                          <span>
                            "感謝のレンズ"（得られたものはなにか、に焦点を当てる）
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="mt-1 text-orange-500">•</span>
                          <span>
                            "タイミングのレンズ"（今は適切な時期でなかった、と思う）
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="mt-1 text-orange-500">•</span>
                          <span>
                            "挑戦のレンズ"（壁に直面して怯めて英雄となる、と思う）
                          </span>
                        </li>
                      </ul>
                      <p className="mb-6 text-xl leading-relaxed text-gray-700">
                        「物事の捉え方を変えるためのレンズ」を意図的に使い分ける
                      </p>
                      <div className="mb-8 rounded-3xl border-2 border-yellow-300 bg-yellow-50 p-10">
                        <p className="text-center text-3xl leading-relaxed text-gray-900">
                          "やったこと"に対するラベリング
                        </p>
                      </div>
                      <p className="mb-6 text-center text-xl text-gray-700">
                        ポジティブになるための仕組み
                      </p>
                      <div className="mb-10 rounded-3xl border-2 border-gray-300 bg-white p-8">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-4">
                            <p className="text-lg text-gray-800">学んだ</p>
                          </div>
                          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-4">
                            <p className="text-lg text-gray-800">挑戦</p>
                          </div>
                          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-4">
                            <p className="text-lg text-gray-800">リトライ</p>
                          </div>
                          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-4">
                            <p className="text-lg text-gray-800">分析</p>
                          </div>
                          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-4">
                            <p className="text-lg text-gray-800">達成</p>
                          </div>
                          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-4">
                            <p className="text-lg text-gray-800">感謝</p>
                          </div>
                        </div>
                      </div>

                      {/* 記事として蓄積 */}
                      <div className="mb-8 rounded-3xl border-2 border-orange-100 bg-gradient-to-r from-orange-50 to-pink-50 p-10">
                        <div className="mb-6 flex items-center gap-4">
                          <div className="text-4xl">📖</div>
                          <div>
                            <p className="mb-2 text-2xl text-gray-900">
                              学びを記事として蓄積
                            </p>
                            <p className="text-lg text-gray-600">
                              Zenn風のMarkdownエディタで振り返りを記
                            </p>
                          </div>
                        </div>
                        <ul className="space-y-3 text-lg text-gray-700">
                          <li className="flex items-start gap-3">
                            <span className="mt-1 text-orange-500">✓</span>
                            <span>
                              タスク完了時の学びや気づきを記事形式で保存
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="mt-1 text-orange-500">✓</span>
                            <span>
                              過去の経験を検索・参照できる自分だけのナレッジベース
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="mt-1 text-orange-500">✓</span>
                            <span>
                              成長の跡を可視化し、モチベーションを維持
                            </span>
                          </li>
                        </ul>
                      </div>

                      <div className="rounded-3xl border-2 border-orange-200 bg-orange-50 p-8">
                        <p className="text-center text-2xl leading-relaxed text-gray-900">
                          {principles[selectedFeature].solution}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {selectedFeature === null && (
              <div className="mb-40 text-center">
                <p className="text-xl text-gray-500">
                  👆 原則をクリックして、対応する機能を見る
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        {/* Gradient Background - smooth transition from white to pastel */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 via-purple-50/70 to-pink-50"></div>

        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-purple-300 blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-pink-300 blur-3xl"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-6xl">
            {/* Header */}
            <div className="mb-12 text-center md:mb-20">
              <h3 className="mb-6 text-3xl tracking-tight text-gray-900 md:text-6xl">
                料金プラン
              </h3>
              <p className="mb-4 text-lg text-gray-600 md:text-2xl">
                月に飲み物1つ分の料金で、目標達成をサポート
              </p>
              <p className="text-sm text-gray-500 md:text-base">
                まずは2ヶ月、無料でお試しください
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {/* Monthly Plan */}
              <div className="rounded-3xl border-2 border-purple-200 bg-white/80 p-8 shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl md:rounded-[2.5rem] md:p-12">
                <div className="mb-8 text-center">
                  <div className="mb-6 inline-block rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 text-sm text-white md:text-base">
                    人気プラン
                  </div>
                  <h4 className="mb-4 text-2xl text-gray-900 md:text-3xl">
                    月額プラン
                  </h4>
                  <div className="mb-4 flex items-end justify-center gap-2">
                    <span className="text-5xl text-gray-900 md:text-7xl">
                      ¥200
                    </span>
                    <span className="mb-2 text-xl text-gray-500 md:text-2xl">
                      /月
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 md:text-base">
                    コーヒー1杯分で始められる
                  </p>
                </div>
                <ul className="mb-8 space-y-4">
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">
                      2ヶ月の無料トライアル
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-500 md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">
                      全機能が使い放題
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-500 md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">
                      いつでもキャンセル可能
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-500 md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">
                      クレジットカード決済
                    </span>
                  </li>
                </ul>
              </div>

              {/* Lifetime Plan */}
              <div className="rounded-3xl border-2 border-blue-200 bg-white/80 p-8 shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl md:rounded-[2.5rem] md:p-12">
                <div className="mb-8 text-center">
                  <div className="mb-6 inline-block rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2 text-sm text-white md:text-base">
                    お得プラン
                  </div>
                  <h4 className="mb-4 text-2xl text-gray-900 md:text-3xl">
                    買い切りプラン
                  </h4>
                  <div className="mb-4 flex items-end justify-center gap-2">
                    <span className="text-5xl text-gray-900 md:text-7xl">
                      ¥3,500
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 md:text-base">
                    約1年半分の料金で永久に使える
                  </p>
                </div>
                <ul className="mb-8 space-y-4">
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">
                      2週間の無料トライアル
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">
                      全機能が使い放題
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">
                      一度きりのお支払い
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-500 md:h-6 md:w-6" />
                    <span className="text-sm md:text-base">
                      クレジットカード・PayPay対応予定
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Note */}
            <div className="rounded-2xl border border-gray-200 bg-white/60 p-6 text-center backdrop-blur-sm md:rounded-3xl md:p-8">
              <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                💡 どちらのプランも
                <span className="text-purple-600">2ヶ月無料</span>
                でお試しいただけます。
                <br className="hidden md:inline" />
                トライアル期間中はいつでもキャンセル可能で、料金は一切かかりません。
              </p>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade to purple/pink for CTA */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-purple-100/50 to-purple-200/80 md:h-48"></div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 py-48">
        {/* Top gradient overlay for smooth transition */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 h-32 bg-gradient-to-b from-purple-200/80 to-transparent md:h-48"></div>

        <div className="container relative z-10 mx-auto px-8 text-center">
          <h2 className="mb-6 text-3xl leading-[1.15] tracking-tight text-white md:mb-10 md:text-7xl">
            未知への恐怖を、
            <br />
            既知の安心に
          </h2>
          <p className="mx-auto mb-12 max-w-2xl px-4 text-base leading-relaxed tracking-wide text-purple-100 md:mb-20 md:text-2xl">
            学生やフリーランスのための、新時代のタスク管理アプリ
          </p>
          <button
            onClick={onGetStarted}
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base tracking-wide text-gray-900 transition-all hover:scale-105 hover:shadow-2xl md:gap-4 md:px-20 md:py-7 md:text-2xl"
          >
            今すぐはじめる
            <ArrowRight className="h-5 w-5 md:h-6 md:w-6" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 pb-16 pt-0 md:pb-20">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-white blur-3xl"></div>
        </div>

        <div className="container relative z-10 mx-auto px-6 md:px-12">
          <div className="mx-auto max-w-6xl">
            {/* Main Footer Content */}
            <div className="mb-8 rounded-3xl border-2 border-white/20 bg-white/10 p-8 shadow-lg backdrop-blur-sm md:rounded-[2.5rem] md:p-12">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
                {/* Logo & Tagline */}
                <div className="md:col-span-2">
                  <img
                    src={logoImage}
                    alt="Novel Logo"
                    className="mb-4 h-10 w-auto object-contain md:h-12"
                  />
                  <p className="mb-3 text-lg leading-relaxed text-white md:text-xl">
                    未知への恐怖を、既知の安心に。
                  </p>
                  <p className="max-w-md text-sm leading-relaxed text-purple-100 md:text-base">
                    学生やフリーランスのための、新時代のタスク管理アプリ
                  </p>
                </div>

                {/* Legal Links */}
                <div>
                  <h4 className="mb-4 text-base text-white md:text-lg">
                    Legal
                  </h4>
                  <div className="flex flex-col gap-3 text-sm md:text-base">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (onViewTerms) onViewTerms();
                      }}
                      className="flex items-center gap-2 text-left text-purple-100 transition-colors duration-200 hover:text-white"
                    >
                      <span className="text-white">→</span>
                      利用規約
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (onViewPrivacy) onViewPrivacy();
                      }}
                      className="flex items-center gap-2 text-left text-purple-100 transition-colors duration-200 hover:text-white"
                    >
                      <span className="text-white">→</span>
                      プライバシーポリシー
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center">
              <p className="text-sm text-purple-100">
                © 2025 Novel. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
