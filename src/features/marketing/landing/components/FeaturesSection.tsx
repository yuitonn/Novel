import { principles } from "../hooks/useLanding";

interface FeaturesSectionProps {
  selectedFeature: number | null;
  setSelectedFeature: (value: number | null) => void;
}

export function FeaturesSection({
  selectedFeature,
  setSelectedFeature,
}: FeaturesSectionProps) {
  return (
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
                className={`w-fullnded-2xl border-2 bg-white p-8 text-left transition-all duration-300 md:rounded-3xl md:p-14 ${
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
            <FeatureExplanationPanel selectedFeature={selectedFeature} />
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
  );
}

function FeatureExplanationPanel({
  selectedFeature,
}: {
  selectedFeature: number;
}) {
  return (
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
        {selectedFeature === 0 && <ReframeContent />}
        {selectedFeature === 1 && <PrimeContent />}
        {selectedFeature === 2 && <ActContent />}
        {selectedFeature === 3 && <SustainContent />}
      </div>
    </div>
  );
}

function ReframeContent() {
  return (
    <>
      <p className="mb-4 text-2xl leading-relaxed text-gray-700">
        このプロジェクトでは何を達成したいのか？
      </p>
      <div className="mt-6 space-y-2 text-lg text-gray-600">
        <p className="mb-4">例えば...</p>
        <ul className="space-y-3">
          {principles[0].details.map((detail, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 text-purple-500">•</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-10 rounded-3xl border-2 border-purple-200 bg-purple-50 p-8">
        <p className="text-center text-2xl leading-relaxed text-gray-900">
          {principles[0].solution}
        </p>
      </div>
    </>
  );
}

function PrimeContent() {
  return (
    <>
      <p className="mb-4 text-2xl leading-relaxed text-gray-700">
        成功には「不思議な習慣」が必要である
      </p>
      <div className="mt-6 space-y-4 text-lg text-gray-600">
        <ul className="mb-6 space-y-3">
          {principles[1].details.slice(0, 2).map((detail, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 text-pink-500">•</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
        <p className="leading-relaxed">{principles[1].details[2]}</p>
        <p className="mt-4 text-xl">{principles[1].details[3]}</p>
        <p className="text-xl text-pink-600">→ {principles[1].details[4]}</p>
      </div>
      <div className="mt-10 rounded-3xl border-2 border-pink-200 bg-pink-50 p-8">
        <p className="text-center text-2xl leading-relaxed text-gray-900">
          {principles[1].solution}
        </p>
      </div>
    </>
  );
}

function ActContent() {
  return (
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
          {principles[2].solution}
        </p>
      </div>
    </>
  );
}

function SustainContent() {
  return (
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
          <span>"感謝のレンズ"（得られたものはなにか、に焦点を当てる）</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-1 text-orange-500">•</span>
          <span>"タイミングのレンズ"（今は適切な時期でなかった、と思う）</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-1 text-orange-500">•</span>
          <span>"挑戦のレンズ"（壁に直面して怯めて英雄となる、と思う）</span>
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
            <p className="mb-2 text-2xl text-gray-900">学びを記事として蓄積</p>
            <p className="text-lg text-gray-600">
              Zenn風のMarkdownエディタで振り返りを記
            </p>
          </div>
        </div>
        <ul className="space-y-3 text-lg text-gray-700">
          <li className="flex items-start gap-3">
            <span className="mt-1 text-orange-500">✓</span>
            <span>タスク完了時の学びや気づきを記事形式で保存</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 text-orange-500">✓</span>
            <span>過去の経験を検索・参照できる自分だけのナレッジベース</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 text-orange-500">✓</span>
            <span>成長の跡を可視化し、モチベーションを維持</span>
          </li>
        </ul>
      </div>

      <div className="rounded-3xl border-2 border-orange-200 bg-orange-50 p-8">
        <p className="text-center text-2xl leading-relaxed text-gray-900">
          {principles[3].solution}
        </p>
      </div>
    </>
  );
}
