import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

// 画像パスを定数として定義（ローカル開発用）
const logoImage = '/images/logo.png';
const projectorScreenshot = '/images/projector.png';
const hobbitScreenshot = '/images/hobbit.png';
const novelScreenshot = '/images/novels.png';
const designScreenshot = '/images/design.png';
const heroImage = '/images/hero.png';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin?: () => void;
  onViewFeature?: (feature: 'projector' | 'hobbit' | 'design' | 'novel') => void;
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
      num: '01',
      text: '捉え方を変える',
      color: 'bg-purple-500',
      en: 'Reframe',
      feature: 'Projector',
      featureEmoji: '📽️',
      description: 'このプロジェクトでは何を達成したいのか？',
      solution: 'プロジェクトごとにやることを整理し、Doを定義する',
      details: [
        '1週間のタスクを頑張れるようになりたい',
        'エンジニアとして成長したい',
        '参加している開発案件に貢献したい',
        '運営をやりこなせるように全体を見たい',
        'ミライのために勉強を頑張りたい',
      ],
    },
    {
      num: '02',
      text: '新たなリスクに備える',
      color: 'bg-pink-500',
      en: 'Prime',
      feature: 'Hobbit',
      featureEmoji: '🎯',
      description: '成功には「不思議な習慣」が必要である',
      solution: '"やること"に着手するまでをテンプレ化',
      details: [
        'いつも決まった座席に座る',
        '同じ服を何着も持っている',
        'ある側面の不確実性を減らすことで、他の側面での不確実性を許容できる"余裕"を持つ',
        '実際に何をする必要があるのか？',
        'アイゼンハワーマトリックスで整理',
      ],
    },
    {
      num: '03',
      text: '何らかの行動を起こす',
      color: 'bg-blue-500',
      en: 'Act',
      feature: 'Design',
      featureEmoji: '💡',
      description: 'やることの粒度を小さくする',
      solution: 'タスクを細分化し、最初の一歩を明確にする',
      details: [
        '大きなタスクを小さく分解',
        '次に何をすべきか明確にする',
        '着手しやすい状態を作る',
        'ステップバイステップで進める',
        '進捗を可視化する',
      ],
    },
    {
      num: '04',
      text: '自分自身を保つ',
      color: 'bg-orange-500',
      en: 'Sustain',
      feature: 'Novel',
      featureEmoji: '📖',
      description: '振り返りでレジリエンスを強化',
      solution: '新しい形のラベリングで向き合う',
      details: [
        '達成したことを記録',
        '学んだことを言語化',
        '挑戦を称賛する',
        '失敗から学ぶ',
        '成長を実感する',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 overflow-hidden px-6">
        {/* Curved bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 bg-white"
          style={{
            clipPath: 'ellipse(75% 100% at 50% 100%)',
          }}
        ></div>

        {/* Hero Image - Background (behind content) */}
        <div className="absolute right-0 top-0 bottom-0 w-[60%] hidden lg:block pointer-events-none z-0">
          <div className="relative h-full flex items-start justify-end pr-8 pt-40">
            <div className="relative w-full max-w-3xl">
              <div className="absolute -inset-8 bg-purple-200/30 rounded-[4rem] blur-3xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-purple-200/40 backdrop-blur-sm opacity-85">
                <img src={heroImage} alt="Novel App Interface" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-8 pt-8 pb-32 md:pb-56 max-w-8xl relative z-10">
          <nav className="flex items-center justify-between mb-20 md:mb-40">
            <div className="flex items-center gap-3">
              <img
                src={logoImage}
                alt="Novel Logo"
                className="h-10 md:h-16 w-auto object-contain"
              />
            </div>
            <button
              onClick={onLogin}
              className="bg-white/80 backdrop-blur-sm text-purple-600 px-4 md:px-8 py-2 md:py-4 rounded-full text-sm md:text-xl border-2 border-purple-200 hover:bg-white transition-all tracking-wide shadow-sm hover:shadow-md"
            >
              ログイン
            </button>
          </nav>

          <div className="relative z-10">
            <div>
              {/* Left: Text Content */}
              <div>
                <h1 className="text-4xl text-gray-900 mb-1 leading-[1.2] tracking-tight max-w-5xl">
                  未知への恐怖を、
                </h1>
                <h1 className="text-5xl text-gray-900 mb-6 leading-[1.2] tracking-tight max-w-5xl">
                  既知の安心に。
                </h1>
                <p className="textxl text-gray-700 mb-12 max-w-3xl leading-relaxed tracking-wide">
                  学生やフリーランスのための
                  <br className="md:hidden" />
                  新時代の
                  <br className="hidden md:inline" />
                  タスク管理アプリ
                </p>
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 md:px-16 py-3 md:py-6 rounded-full text-base md:text-xl hover:shadow-2xl transition-all hover:scale-105 inline-flex items-center gap-2 md:gap-3 tracking-wide shadow-lg"
                >
                  今すぐはじめる
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Problems */}
      <section className="py-20 md:py-40 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl md:text-6xl mb-8 md:mb-16 text-gray-900 leading-[1.15] tracking-tight">
              こんな悩み、
              <br />
              ありませんか？
            </h2>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-6 md:p-14 text-center max-w-3xl mx-auto">
            <p className="text-sm md:text-base text-purple-500 mb-6 md:mb-8 tracking-wide uppercase">
              よくあるモヤモヤ
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-base md:text-xl text-gray-800">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 md:p-6">
                何すればいいかわからない
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 md:p-6">
                やる気にならない...
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 md:p-6">
                他のことで気が逸れる
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 md:p-6">
                何やったっけ
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Core Problem */}
      <section className="relative py-20 md:py-40 bg-gray-900 overflow-hidden">
        {/* Curved top and bottom */}
        <div
          className="absolute top-0 left-0 right-0 h-16 md:h-32 bg-white"
          style={{
            clipPath: 'ellipse(75% 100% at 50% 0%)',
          }}
        ></div>
        <div
          className="absolute bottom-0 left-0 right-0 h-16 md:h-32 bg-pink-50"
          style={{
            clipPath: 'ellipse(75% 100% at 50% 100%)',
          }}
        ></div>

        <div className="container mx-auto px-4 md:px-8 py-12 md:py-24">
          <div className="text-center max-w-5xl mx-auto">
            <p className="text-lg md:text-3xl text-gray-400 mb-8 md:mb-16 tracking-wide">
              つまるところ、
            </p>
            <div className="inline-block bg-white/10 px-6 py-3 md:px-14 md:py-7 rounded-2xl md:rounded-3xl mb-12 md:mb-24 backdrop-blur-sm">
              <p className="text-2xl md:text-5xl text-white tracking-tight">なんかやる気が出ない</p>
            </div>

            <div className="mb-12 md:mb-24">
              <h2
                className="text-5xl md:text-8xl lg:text-9xl mb-8 md:mb-16 leading-none tracking-tighter"
                style={{
                  background: 'linear-gradient(135deg, #A855F7 0%, #EC4899 50%, #F97316 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                未知への恐怖
              </h2>
            </div>

            <p className="text-lg md:text-3xl text-gray-300 leading-[1.6] max-w-3xl mx-auto tracking-wide px-4">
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
      <section className="pt-32 md:pt-56 pb-24 md:pb-40 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 md:mb-24">
              <a
                href="https://hbr.org/2022/07/how-to-overcome-your-fear-of-the-unknown"
                target="_blank"
              >
                <div className="inline-flex flex-col md:flex-row items-center gap-2 md:gap-4 mb-12 md:mb-20 bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-3 md:px-10 md:py-5 rounded-full shadow-lg">
                  <span className="text-white text-xs md:text-sm tracking-widest uppercase opacity-60">
                    Based on
                  </span>
                  <div className="hidden md:block w-px h-6 bg-white/20"></div>
                  <span className="text-white text-sm md:text-lg tracking-wide">
                    Harvard Business Review
                  </span>
                </div>
              </a>
              <h3 className="text-xl md:text-3xl text-gray-900 leading-[1.2] tracking-tight mb-4 md:mb-6">
                <span className="text-2xl md:text-5xl pr-1">未知への恐怖</span>を克服する
              </h3>
              <h3 className="text-xl md:text-3xl text-gray-900 leading-[1.2] tracking-tight mb-3 md:mb-6">
                4つの原則
              </h3>
              <a
                href="https://hbr.org/2022/07/how-to-overcome-your-fear-of-the-unknown"
                target="_blank"
              >
                <p className="text-gray-500 text-sm md:text-base tracking-wide">
                  Fear of the Unknown: How to Overcome It
                </p>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12 md:mb-20">
              {principles.map((item) => (
                <div
                  key={item.num}
                  className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-12 border-2 border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                    <div
                      className={`${item.color} text-white text-sm md:text-base px-3 py-1 md:px-4 md:py-2 rounded-full`}
                    >
                      {item.num}
                    </div>
                    <span className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                      {item.en}
                    </span>
                  </div>
                  <p className="text-xl md:text-3xl text-gray-900 leading-tight tracking-tight">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center mt-16 md:mt-32">
              <p className="text-2xl md:text-4xl text-gray-900 mb-12 md:mb-24 tracking-tight">
                これを実現するアプリが
              </p>
              <div className="inline-block bg-white rounded-3xl px-12 py-10 md:px-24 md:py-20 shadow-2xl">
                <img src={logoImage} alt="Novel" className="h-16 md:h-28" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: App Screenshots */}
      <section className="py-20 md:py-40 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 md:mb-32">
              <h3 className="text-3xl md:text-7xl text-gray-900 mb-4 md:mb-6 tracking-tight leading-tight">
                実際の画面
              </h3>
              <p className="text-lg md:text-2xl text-gray-600 tracking-wide">
                直感的で使いやすいインターフェース
              </p>
            </div>

            <div className="space-y-24 md:space-y-48">
              {/* Projector - Full width with gradient bg */}
              <div className="relative -mx-4 md:-mx-8 lg:-mx-20">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 transform -skew-y-1 md:-skew-y-2"></div>
                <div className="relative px-4 md:px-8 lg:px-20 py-16 md:py-32">
                  <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-center">
                      <div className="md:col-span-2 text-white">
                        <div className="text-4xl md:text-6xl mb-4 md:mb-6">📽️</div>
                        <h4 className="text-3xl md:text-6xl mb-4 md:mb-8 leading-tight tracking-tight">
                          Projector
                        </h4>
                        <p className="text-base md:text-2xl leading-relaxed mb-6 md:mb-10 text-blue-50">
                          プロジェクトの全体像を把握し、目標達成までの道のりを明確に。
                        </p>
                        <ul className="space-y-3 md:space-y-5 text-sm md:text-xl">
                          <li className="flex items-center gap-3 md:gap-4">
                            <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full flex-shrink-0"></div>
                            プロジェクトの目標を設定
                          </li>
                          <li className="flex items-center gap-3 md:gap-4">
                            <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full flex-shrink-0"></div>
                            進行中と完了したHobbitを確認
                          </li>
                          <li className="flex items-center gap-3 md:gap-4">
                            <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full flex-shrink-0"></div>
                            達成度を可視化
                          </li>
                        </ul>
                      </div>
                      <div className="md:col-span-3">
                        <div className="relative">
                          <div className="absolute -inset-2 md:-inset-4 bg-white/20 rounded-2xl md:rounded-[3rem] blur-xl md:blur-2xl"></div>
                          <div className="relative rounded-xl md:rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500 border-2 md:border-4 border-white/30">
                            <img src={projectorScreenshot} alt="Projector画面" className="w-full" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hobbit - Angled layout */}
              <div className="relative px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center max-w-7xl mx-auto">
                  <div className="relative">
                    <div className="absolute -inset-4 md:-inset-8 bg-gradient-to-br from-green-200 to-blue-200 rounded-3xl md:rounded-[4rem] opacity-20 blur-2xl md:blur-3xl"></div>
                    <div className="relative rounded-xl md:rounded-3xl overflow-hidden shadow-2xl transform hover:-rotate-0 md:-rotate-2 transition-transform duration-500 border border-gray-200">
                      <img src={hobbitScreenshot} alt="Hobbit画面" className="w-full" />
                    </div>
                  </div>
                  <div>
                    <div className="text-4xl md:text-6xl mb-4 md:mb-6">🎯</div>
                    <h4 className="text-3xl md:text-6xl mb-4 md:mb-8 text-gray-900 leading-tight tracking-tight">
                      Hobbit
                    </h4>
                    <p className="text-base md:text-2xl text-gray-700 leading-relaxed mb-6 md:mb-10">
                      4象限マトリックスでタスクを整理。ドラッグ&ドロップで直感的に移動できます。
                    </p>
                    <ul className="space-y-3 md:space-y-5 text-sm md:text-xl text-gray-600">
                      <li className="flex items-center gap-3 md:gap-4">
                        <div className="w-6 h-6 md:w-8 md:h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 md:w-5 md:h-5 text-white" />
                        </div>
                        アイゼンハワーマトリックス
                      </li>
                      <li className="flex items-center gap-3 md:gap-4">
                        <div className="w-6 h-6 md:w-8 md:h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 md:w-5 md:h-5 text-white" />
                        </div>
                        ドラッグ&ドロップ対応
                      </li>
                      <li className="flex items-center gap-3 md:gap-4">
                        <div className="w-6 h-6 md:w-8 md:h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 md:w-5 md:h-5 text-white" />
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
                <div className="relative px-4 md:px-8 lg:px-20 py-16 md:py-32">
                  <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-center">
                      <div className="md:col-span-3 order-2 md:order-1">
                        <div className="relative">
                          <div className="absolute -inset-2 md:-inset-4 bg-white/20 rounded-2xl md:rounded-[3rem] blur-xl md:blur-2xl"></div>
                          <div className="relative rounded-xl md:rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500 border-2 md:border-4 border-white/30">
                            <img src={designScreenshot} alt="Design画面" className="w-full" />
                          </div>
                        </div>
                      </div>
                      <div className="md:col-span-2 text-white order-1 md:order-2">
                        <div className="text-4xl md:text-6xl mb-4 md:mb-6">💡</div>
                        <h4 className="text-3xl md:text-6xl mb-4 md:mb-8 leading-tight tracking-tight">
                          Design
                        </h4>
                        <p className="text-base md:text-2xl leading-relaxed mb-6 md:mb-10 text-pink-50">
                          やることの粒度を小さくして、ミライに向けて設計する
                        </p>
                        <ul className="space-y-3 md:space-y-5 text-sm md:text-xl">
                          <li className="flex items-center gap-3 md:gap-4">
                            <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full flex-shrink-0"></div>
                            タスクの粒度を調整
                          </li>
                          <li className="flex items-center gap-3 md:gap-4">
                            <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full flex-shrink-0"></div>
                            ミライのビジョンを描く
                          </li>
                          <li className="flex items-center gap-3 md:gap-4">
                            <div className="w-2 h-2 md:w-3 md:h-3 bg-white rounded-full flex-shrink-0"></div>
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center max-w-7xl mx-auto">
                  <div className="order-2 md:order-1">
                    <div className="text-4xl md:text-6xl mb-4 md:mb-6">📖</div>
                    <h4 className="text-3xl md:text-6xl mb-4 md:mb-8 text-gray-900 leading-tight tracking-tight">
                      Novel
                    </h4>
                    <p className="text-base md:text-2xl text-gray-700 leading-relaxed mb-6 md:mb-10">
                      完了したアクションを記事として振り返り。Zenn風のMarkdownエディタで学びを記録。
                    </p>
                    <ul className="space-y-3 md:space-y-5 text-sm md:text-xl text-gray-600">
                      <li className="flex items-center gap-3 md:gap-4">
                        <div className="w-6 h-6 md:w-8 md:h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 md:w-5 md:h-5 text-white" />
                        </div>
                        Markdownエディタ搭載
                      </li>
                      <li className="flex items-center gap-3 md:gap-4">
                        <div className="w-6 h-6 md:w-8 md:h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 md:w-5 md:h-5 text-white" />
                        </div>
                        6種類のラベリング
                      </li>
                      <li className="flex items-center gap-3 md:gap-4">
                        <div className="w-6 h-6 md:w-8 md:h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 md:w-5 md:h-5 text-white" />
                        </div>
                        振り返りメモ機能
                      </li>
                    </ul>
                  </div>
                  <div className="order-1 md:order-2 relative">
                    <div className="absolute -inset-4 md:-inset-8 bg-gradient-to-br from-purple-200 to-pink-200 rounded-3xl md:rounded-[4rem] opacity-20 blur-2xl md:blur-3xl"></div>
                    <div className="relative rounded-xl md:rounded-3xl overflow-hidden shadow-2xl transform hover:rotate-0 md:rotate-2 transition-transform duration-500 border border-gray-200">
                      <img src={novelScreenshot} alt="Novel編集画面" className="w-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Features Grid */}
      <section className="pt-32 md:pt-56 pb-12 md:pb-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <h3 className="text-3xl md:text-6xl text-gray-900 mb-12 md:mb-24 text-center tracking-tight">
              4つの原則を機能で
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12 md:mb-16">
              {principles.map((principle, index) => (
                <button
                  key={index}
                  className={`w-full bg-white rounded-2xl md:rounded-3xl p-8 md:p-14 transition-all duration-300 border-2 text-left ${
                    selectedFeature === index
                      ? `${principle.color.replace('bg-', 'border-')} shadow-2xl scale-[1.02]`
                      : 'border-gray-100 hover:shadow-xl hover:scale-[1.02]'
                  }`}
                  onClick={() => setSelectedFeature(selectedFeature === index ? null : index)}
                >
                  <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                    <div
                      className={`${principle.color} text-white text-sm md:text-base px-3 py-1.5 md:px-4 md:py-2 rounded-full`}
                    >
                      {principle.num}
                    </div>
                    <span className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                      {principle.en}
                    </span>
                  </div>
                  <p className="text-xl md:text-3xl text-gray-900 leading-tight tracking-tight mb-0">
                    {principle.text}
                  </p>
                </button>
              ))}
            </div>

            {/* Feature explanation panel */}
            {selectedFeature !== null && (
              <div className="mb-20 md:mb-40 bg-white rounded-2xl md:rounded-[3rem] p-8 md:p-16 shadow-2xl border-2 border-gray-100 transform transition-all duration-500">
                <div className="max-w-5xl mx-auto">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 mb-8 md:mb-12 pb-6 md:pb-8 border-b-2 border-gray-100">
                    <div className="text-5xl md:text-7xl">
                      {principles[selectedFeature].featureEmoji}
                    </div>
                    <div>
                      <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider mb-1 md:mb-2">
                        {principles[selectedFeature].en} → Solution
                      </div>
                      <h4 className="text-3xl md:text-5xl text-gray-900 tracking-tight">
                        {principles[selectedFeature].feature}
                      </h4>
                    </div>
                  </div>

                  {/* Content based on principle */}
                  {selectedFeature === 0 && (
                    <>
                      <p className="text-2xl text-gray-700 leading-relaxed mb-4">
                        このプロジェクトでは何を達成したいのか？
                      </p>
                      <div className="mt-6 text-lg text-gray-600 space-y-2">
                        <p className="mb-4">例えば...</p>
                        <ul className="space-y-3">
                          {principles[selectedFeature].details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="text-purple-500 mt-1">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-10 bg-purple-50 border-2 border-purple-200 rounded-3xl p-8">
                        <p className="text-2xl text-gray-900 text-center leading-relaxed">
                          {principles[selectedFeature].solution}
                        </p>
                      </div>
                    </>
                  )}

                  {selectedFeature === 1 && (
                    <>
                      <p className="text-2xl text-gray-700 leading-relaxed mb-4">
                        成功には「不思議な習慣」が必要である
                      </p>
                      <div className="mt-6 text-lg text-gray-600 space-y-4">
                        <ul className="space-y-3 mb-6">
                          {principles[selectedFeature].details.slice(0, 2).map((detail, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="text-pink-500 mt-1">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="leading-relaxed">{principles[selectedFeature].details[2]}</p>
                        <p className="text-xl mt-4">{principles[selectedFeature].details[3]}</p>
                        <p className="text-xl text-pink-600">
                          → {principles[selectedFeature].details[4]}
                        </p>
                      </div>
                      <div className="mt-10 bg-pink-50 border-2 border-pink-200 rounded-3xl p-8">
                        <p className="text-2xl text-gray-900 text-center leading-relaxed">
                          {principles[selectedFeature].solution}
                        </p>
                      </div>
                    </>
                  )}

                  {selectedFeature === 2 && (
                    <>
                      <p className="text-2xl text-gray-700 leading-relaxed mb-4">
                        「やることの粒度を小さくする」
                      </p>
                      <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                        少しずつ始めるほうが効果的で、不安も少ない
                      </p>
                      <div className="bg-yellow-50 border-2 border-yellow-300 rounded-3xl p-10 mb-8">
                        <p className="text-3xl text-gray-900 text-center leading-relaxed">
                          各タスクの具体を定義
                        </p>
                      </div>
                      <ul className="space-y-3 text-lg text-gray-600 mb-10">
                        <li className="flex items-start gap-3">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>どういう手順なのか</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>達成のための条件は何か</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>疑問や不明点はあるのか</span>
                        </li>
                      </ul>
                      <div className="bg-blue-50 border-2 border-blue-200 rounded-3xl p-8">
                        <p className="text-2xl text-gray-900 text-center leading-relaxed">
                          {principles[selectedFeature].solution}
                        </p>
                      </div>
                    </>
                  )}

                  {selectedFeature === 3 && (
                    <>
                      <p className="text-2xl text-gray-700 leading-relaxed mb-4">
                        成功には「不確実性がもたらす苦立ちを処理する必要」がある
                      </p>
                      <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                        物事の捉え方を変えるための「レンズ」
                      </p>
                      <ul className="space-y-3 text-lg text-gray-600 mb-10">
                        <li className="flex items-start gap-3">
                          <span className="text-orange-500 mt-1">•</span>
                          <span>"感謝のレンズ"（得られたものはなにか、に焦点を当てる）</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-orange-500 mt-1">•</span>
                          <span>"タイミングのレンズ"（今は適切な時期でなかった、と思う）</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-orange-500 mt-1">•</span>
                          <span>"挑戦のレンズ"（壁に直面して怯めて英雄となる、と思う）</span>
                        </li>
                      </ul>
                      <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                        「物事の捉え方を変えるためのレンズ」を意図的に使い分ける
                      </p>
                      <div className="bg-yellow-50 border-2 border-yellow-300 rounded-3xl p-10 mb-8">
                        <p className="text-3xl text-gray-900 text-center leading-relaxed">
                          "やったこと"に対するラベリング
                        </p>
                      </div>
                      <p className="text-xl text-gray-700 mb-6 text-center">
                        ポジティブになるための仕組み
                      </p>
                      <div className="bg-white border-2 border-gray-300 rounded-3xl p-8 mb-10">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="bg-gray-50 rounded-xl py-4 px-3 border border-gray-200">
                            <p className="text-lg text-gray-800">学んだ</p>
                          </div>
                          <div className="bg-gray-50 rounded-xl py-4 px-3 border border-gray-200">
                            <p className="text-lg text-gray-800">挑戦</p>
                          </div>
                          <div className="bg-gray-50 rounded-xl py-4 px-3 border border-gray-200">
                            <p className="text-lg text-gray-800">リトライ</p>
                          </div>
                          <div className="bg-gray-50 rounded-xl py-4 px-3 border border-gray-200">
                            <p className="text-lg text-gray-800">分析</p>
                          </div>
                          <div className="bg-gray-50 rounded-xl py-4 px-3 border border-gray-200">
                            <p className="text-lg text-gray-800">達成</p>
                          </div>
                          <div className="bg-gray-50 rounded-xl py-4 px-3 border border-gray-200">
                            <p className="text-lg text-gray-800">感謝</p>
                          </div>
                        </div>
                      </div>

                      {/* 記事として蓄積 */}
                      <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-3xl p-10 mb-8 border-2 border-orange-100">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="text-4xl">📖</div>
                          <div>
                            <p className="text-2xl text-gray-900 mb-2">学びを記事として蓄積</p>
                            <p className="text-lg text-gray-600">
                              Zenn風のMarkdownエディタで振り返りを記
                            </p>
                          </div>
                        </div>
                        <ul className="space-y-3 text-lg text-gray-700">
                          <li className="flex items-start gap-3">
                            <span className="text-orange-500 mt-1">✓</span>
                            <span>タスク完了時の学びや気づきを記事形式で保存</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-orange-500 mt-1">✓</span>
                            <span>過去の経験を検索・参照できる自分だけのナレッジベース</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-orange-500 mt-1">✓</span>
                            <span>成長の跡を可視化し、モチベーションを維持</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-8">
                        <p className="text-2xl text-gray-900 text-center leading-relaxed">
                          {principles[selectedFeature].solution}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {selectedFeature === null && (
              <div className="text-center mb-40">
                <p className="text-xl text-gray-500">👆 原則をクリックして、対応する機能を見る</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Gradient Background - smooth transition from white to pastel */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 via-purple-50/70 to-pink-50"></div>

        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-300 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12 md:mb-20">
              <h3 className="text-3xl md:text-6xl text-gray-900 mb-6 tracking-tight">料金プラン</h3>
              <p className="text-lg md:text-2xl text-gray-600 mb-4">
                月に飲み物1つ分の料金で、目標達成をサポート
              </p>
              <p className="text-sm md:text-base text-gray-500">
                まずは2ヶ月、無料でお試しください
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
              {/* Monthly Plan */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl md:rounded-[2.5rem] p-8 md:p-12 border-2 border-purple-200 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <div className="text-center mb-8">
                  <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm md:text-base mb-6">
                    人気プラン
                  </div>
                  <h4 className="text-2xl md:text-3xl text-gray-900 mb-4">月額プラン</h4>
                  <div className="flex items-end justify-center gap-2 mb-4">
                    <span className="text-5xl md:text-7xl text-gray-900">¥200</span>
                    <span className="text-xl md:text-2xl text-gray-500 mb-2">/月</span>
                  </div>
                  <p className="text-sm md:text-base text-gray-600">コーヒー1杯分で始められる</p>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base">2ヶ月の無料トライアル</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-purple-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base">全機能が使い放題</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-purple-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base">いつでもキャンセル可能</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-purple-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base">クレジットカード決済</span>
                  </li>
                </ul>
              </div>

              {/* Lifetime Plan */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl md:rounded-[2.5rem] p-8 md:p-12 border-2 border-blue-200 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <div className="text-center mb-8">
                  <div className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm md:text-base mb-6">
                    お得プラン
                  </div>
                  <h4 className="text-2xl md:text-3xl text-gray-900 mb-4">買い切りプラン</h4>
                  <div className="flex items-end justify-center gap-2 mb-4">
                    <span className="text-5xl md:text-7xl text-gray-900">¥3,500</span>
                  </div>
                  <p className="text-sm md:text-base text-gray-600">
                    約1年半分の料金で永久に使える
                  </p>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base">2週間の無料トライアル</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base">全機能が使い放題</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base">一度きりのお支払い</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-700">
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base">クレジットカード・PayPay対応予定</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Note */}
            <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200">
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                💡 どちらのプランも<span className="text-purple-600">2ヶ月無料</span>
                でお試しいただけます。
                <br className="hidden md:inline" />
                トライアル期間中はいつでもキャンセル可能で、料金は一切かかりません。
              </p>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade to purple/pink for CTA */}
        <div className="absolute bottom-0 left-0 right-0 h-32 md:h-48 bg-gradient-to-b from-transparent via-purple-100/50 to-purple-200/80 pointer-events-none"></div>
      </section>

      {/* CTA Section */}
      <section className="relative py-48 bg-gradient-to-r from-purple-600 to-pink-600 overflow-hidden">
        {/* Top gradient overlay for smooth transition */}
        <div className="absolute top-0 left-0 right-0 h-32 md:h-48 bg-gradient-to-b from-purple-200/80 to-transparent pointer-events-none"></div>

        <div className="container mx-auto px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-7xl text-white mb-6 md:mb-10 leading-[1.15] tracking-tight">
            未知への恐怖を、
            <br />
            既知の安心に
          </h2>
          <p className="text-base md:text-2xl text-purple-100 mb-12 md:mb-20 max-w-2xl mx-auto leading-relaxed tracking-wide px-4">
            学生やフリーランスのための、新時代のタスク管理アプリ
          </p>
          <button
            onClick={onGetStarted}
            className="bg-white text-gray-900 px-8 md:px-20 py-4 md:py-7 rounded-full text-base md:text-2xl hover:shadow-2xl transition-all hover:scale-105 inline-flex items-center gap-2 md:gap-4 tracking-wide"
          >
            今すぐはじめる
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-r from-purple-600 to-pink-600 pt-0 pb-16 md:pb-20 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-6xl mx-auto">
            {/* Main Footer Content */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl md:rounded-[2.5rem] p-8 md:p-12 border-2 border-white/20 shadow-lg mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                {/* Logo & Tagline */}
                <div className="md:col-span-2">
                  <img
                    src={logoImage}
                    alt="Novel Logo"
                    className="h-10 md:h-12 w-auto object-contain mb-4"
                  />
                  <p className="text-lg md:text-xl text-white mb-3 leading-relaxed">
                    未知への恐怖を、既知の安心に。
                  </p>
                  <p className="text-sm md:text-base text-purple-100 max-w-md leading-relaxed">
                    学生やフリーランスのための、新時代のタスク管理アプリ
                  </p>
                </div>

                {/* Legal Links */}
                <div>
                  <h4 className="text-white text-base md:text-lg mb-4">Legal</h4>
                  <div className="flex flex-col gap-3 text-sm md:text-base">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (onViewTerms) onViewTerms();
                      }}
                      className="text-left text-purple-100 hover:text-white transition-colors duration-200 flex items-center gap-2"
                    >
                      <span className="text-white">→</span>
                      利用規約
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (onViewPrivacy) onViewPrivacy();
                      }}
                      className="text-left text-purple-100 hover:text-white transition-colors duration-200 flex items-center gap-2"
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
              <p className="text-sm text-purple-100">© 2025 Novel. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
