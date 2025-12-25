import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useState } from "react";

export const principles = [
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

export function useLanding() {
  const { goToAuth, goToFeature, goToTerms, goToPrivacy } = useAppNavigation();
  const [selectedPrinciple, setSelectedPrinciple] = useState<number | null>(0);
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  const handleLogin = () => goToAuth("login");
  const handleSignup = () => goToAuth("signup");

  return {
    principles,
    selectedPrinciple,
    setSelectedPrinciple,
    selectedFeature,
    setSelectedFeature,
    handleLogin,
    handleSignup,
    goToTerms,
    goToPrivacy,
  };
}
