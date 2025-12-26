import type { QuadrantType } from "@/types";

export interface ColorConfig {
  bg: string;
  border: string;
  text: string;
}

export const QUADRANT_COLORS: Record<QuadrantType, ColorConfig> = {
  design: { bg: "#FCE4EC", border: "#F8BBD0", text: "#C2185B" },
  action: { bg: "#E3F2FD", border: "#90CAF9", text: "#1976D2" },
  hold_delete: { bg: "#F3E5F5", border: "#CE93D8", text: "#7B1FA2" },
  leave_action: { bg: "#FFF9C4", border: "#FFF59D", text: "#F57C00" },
};

export const LABEL_COLORS: Record<string, ColorConfig> = {
  学んだ: { bg: "#E8F5E9", border: "#A5D6A7", text: "#2E7D32" },
  挑戦: { bg: "#FFF3E0", border: "#FFCC80", text: "#E65100" },
  リトライ: { bg: "#FCE4EC", border: "#F48FB1", text: "#C2185B" },
  分析: { bg: "#E1F5FE", border: "#81D4FA", text: "#0277BD" },
  達成: { bg: "#F3E5F5", border: "#CE93D8", text: "#6A1B9A" },
  感謝: { bg: "#FFF9C4", border: "#FFF59D", text: "#F57F17" },
};

const DEFAULT_COLOR: ColorConfig = {
  bg: "#F5F5F5",
  border: "#E0E0E0",
  text: "#666",
};

export function getQuadrantColor(quadrant: QuadrantType): ColorConfig {
  return QUADRANT_COLORS[quadrant] || DEFAULT_COLOR;
}

export function getLabelColor(label: string): ColorConfig {
  return LABEL_COLORS[label] || DEFAULT_COLOR;
}

export function getQuadrantLabel(quadrant: QuadrantType): string {
  switch (quadrant) {
    case "design":
      return "Design";
    case "action":
      return "Action";
    case "hold_delete":
      return "Hold or delete";
    case "leave_action":
      return "Leave or Action";
    default:
      return quadrant;
  }
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}
