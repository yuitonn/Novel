import type { HobbitAreaType } from "@/types";

/**
 * HobbitAreaの色設定（HEXカラー）
 */
export interface HobbitAreaColors {
  bg: string;
  border: string;
  text: string;
}

/**
 * HobbitAreaの基本設定
 */
export interface HobbitAreaConfig {
  id: HobbitAreaType;
  label: string;
  description: string;
  colors: HobbitAreaColors;
}

/**
 * HobbitArea定義（一元管理）
 */
export const HOBBIT_AREAS: Record<HobbitAreaType, HobbitAreaConfig> = {
  design: {
    id: "design",
    label: "Design",
    description: "緊急でない × 重要",
    colors: { bg: "#FCE4EC", border: "#F8BBD0", text: "#C2185B" },
  },
  action: {
    id: "action",
    label: "Action",
    description: "緊急 × 重要",
    colors: { bg: "#E3F2FD", border: "#90CAF9", text: "#1976D2" },
  },
  hold_delete: {
    id: "hold_delete",
    label: "Hold or delete",
    description: "緊急でない × 重要でない",
    colors: { bg: "#F3E5F5", border: "#CE93D8", text: "#7B1FA2" },
  },
  leave_action: {
    id: "leave_action",
    label: "Leave or Action",
    description: "緊急 × 重要でない",
    colors: { bg: "#FFF9C4", border: "#FFF59D", text: "#F57C00" },
  },
};

/**
 * HobbitAreaの色を取得
 */
export function getHobbitAreaColors(area: HobbitAreaType): HobbitAreaColors {
  return HOBBIT_AREAS[area].colors;
}

/**
 * HobbitAreaのラベルを取得
 */
export function getHobbitAreaLabel(area: HobbitAreaType): string {
  return HOBBIT_AREAS[area].label;
}

/**
 * HobbitAreaのレイアウト順序
 */
export const HOBBIT_AREA_LAYOUT: Array<{
  id: HobbitAreaType;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}> = [
  { id: "design", position: "top-left" },
  { id: "action", position: "top-right" },
  { id: "hold_delete", position: "bottom-left" },
  { id: "leave_action", position: "bottom-right" },
];

/**
 * 各HobbitAreaの基準位置（Canvas用）
 */
export const HOBBIT_AREA_POSITIONS: Record<
  HobbitAreaType,
  { x: number; y: number }
> = {
  design: { x: 25, y: 25 },
  action: { x: 75, y: 25 },
  hold_delete: { x: 25, y: 75 },
  leave_action: { x: 75, y: 75 },
};

/**
 * クリック位置からHobbitAreaを判定
 */
export function getHobbitAreaFromPosition(
  x: number,
  y: number
): HobbitAreaType {
  if (x < 50 && y < 50) return "design";
  if (x >= 50 && y < 50) return "action";
  if (x < 50 && y >= 50) return "hold_delete";
  return "leave_action";
}

// 後方互換性のためのエイリアス（deprecated）
/** @deprecated Use HobbitAreaColors instead */
export type QuadrantColors = HobbitAreaColors;
/** @deprecated Use HobbitAreaConfig instead */
export type QuadrantConfig = HobbitAreaConfig;
/** @deprecated Use HOBBIT_AREAS instead */
export const QUADRANTS = HOBBIT_AREAS;
/** @deprecated Use HOBBIT_AREA_LAYOUT instead */
export const QUADRANT_LAYOUT = HOBBIT_AREA_LAYOUT;
/** @deprecated Use HOBBIT_AREA_POSITIONS instead */
export const QUADRANT_POSITIONS = HOBBIT_AREA_POSITIONS;
/** @deprecated Use getHobbitAreaColors instead */
export const getQuadrantColors = getHobbitAreaColors;
/** @deprecated Use getHobbitAreaLabel instead */
export const getQuadrantLabel = getHobbitAreaLabel;
/** @deprecated Use getHobbitAreaFromPosition instead */
export const getQuadrantFromPosition = getHobbitAreaFromPosition;
