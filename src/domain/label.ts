import type { NovelLabelType } from "@/types";

/**
 * ラベルの色設定（HEXカラー）
 */
export interface LabelColors {
  bg: string;
  border: string;
  text: string;
}

/**
 * ラベル設定
 */
export interface LabelConfig {
  id: NovelLabelType;
  label: string;
  colors: LabelColors;
}

/**
 * Novelラベル定義（一元管理）
 */
export const NOVEL_LABELS: Record<NovelLabelType, LabelConfig> = {
  学んだ: {
    id: "学んだ",
    label: "学んだ",
    colors: { bg: "#E8F5E9", border: "#A5D6A7", text: "#2E7D32" },
  },
  挑戦: {
    id: "挑戦",
    label: "挑戦",
    colors: { bg: "#FFF3E0", border: "#FFCC80", text: "#E65100" },
  },
  リトライ: {
    id: "リトライ",
    label: "リトライ",
    colors: { bg: "#FCE4EC", border: "#F48FB1", text: "#C2185B" },
  },
  分析: {
    id: "分析",
    label: "分析",
    colors: { bg: "#E1F5FE", border: "#81D4FA", text: "#0277BD" },
  },
  達成: {
    id: "達成",
    label: "達成",
    colors: { bg: "#F3E5F5", border: "#CE93D8", text: "#6A1B9A" },
  },
  感謝: {
    id: "感謝",
    label: "感謝",
    colors: { bg: "#FFF9C4", border: "#FFF59D", text: "#F57F17" },
  },
};

const DEFAULT_LABEL_COLORS: LabelColors = {
  bg: "#F5F5F5",
  border: "#E0E0E0",
  text: "#666666",
};

/**
 * ラベルの色を取得
 */
export function getLabelColors(label: string): LabelColors {
  const config = NOVEL_LABELS[label as NovelLabelType];
  return config?.colors || DEFAULT_LABEL_COLORS;
}

/**
 * ラベル一覧を配列で取得
 */
export function getLabelList(): LabelConfig[] {
  return Object.values(NOVEL_LABELS);
}
