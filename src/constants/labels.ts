import type { NovelLabelType } from "../types";

export const NOVEL_LABELS: Array<{
  id: NovelLabelType;
  label: string;
  color: string;
  textColor: string;
}> = [
  {
    id: "学んだ",
    label: "学んだ",
    color: "bg-blue-500",
    textColor: "text-white",
  },
  { id: "挑戦", label: "挑戦", color: "bg-red-500", textColor: "text-white" },
  {
    id: "リトライ",
    label: "リトライ",
    color: "bg-orange-500",
    textColor: "text-white",
  },
  {
    id: "分析",
    label: "分析",
    color: "bg-purple-500",
    textColor: "text-white",
  },
  { id: "達成", label: "達成", color: "bg-green-500", textColor: "text-white" },
  {
    id: "感謝",
    label: "感謝",
    color: "bg-yellow-500",
    textColor: "text-white",
  },
];
