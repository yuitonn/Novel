import type { QuadrantType } from "@/types";

export interface QuadrantConfig {
  id: QuadrantType;
  label: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

export const QUADRANTS: Record<QuadrantType, QuadrantConfig> = {
  design: {
    id: "design",
    label: "Design",
    bgColor: "#FCE4EC",
    borderColor: "#F8BBD0",
    textColor: "#C2185B",
  },
  action: {
    id: "action",
    label: "Action",
    bgColor: "#E3F2FD",
    borderColor: "#90CAF9",
    textColor: "#1976D2",
  },
  hold_delete: {
    id: "hold_delete",
    label: "Hold or delete",
    bgColor: "#F3E5F5",
    borderColor: "#CE93D8",
    textColor: "#7B1FA2",
  },
  leave_action: {
    id: "leave_action",
    label: "Leave or Action",
    bgColor: "#FFF9C4",
    borderColor: "#FFF59D",
    textColor: "#F57C00",
  },
};

/**
 * クリック位置からQuadrantを判定
 */
export function getQuadrantFromPosition(x: number, y: number): QuadrantType {
  if (x < 50 && y < 50) return "design";
  if (x >= 50 && y < 50) return "action";
  if (x < 50 && y >= 50) return "hold_delete";
  return "leave_action";
}

/**
 * 各Quadrantの基準位置
 */
const QUADRANT_BASE_POSITIONS: Record<QuadrantType, { x: number; y: number }> =
  {
    design: { x: 25, y: 25 },
    action: { x: 75, y: 25 },
    hold_delete: { x: 25, y: 75 },
    leave_action: { x: 75, y: 75 },
  };

/**
 * Hobbitのデフォルト位置を計算
 */
export function getDefaultPosition(
  quadrant: QuadrantType,
  index: number,
  totalInQuadrant: number
): { x: number; y: number } {
  const base = QUADRANT_BASE_POSITIONS[quadrant];
  const offset = (index - Math.floor(totalInQuadrant / 2)) * 8;
  return { x: base.x + offset, y: base.y + (index % 2 === 0 ? 5 : -5) };
}
