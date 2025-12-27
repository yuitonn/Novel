import {
  getHobbitAreaFromPosition,
  HOBBIT_AREA_POSITIONS,
  HOBBIT_AREAS,
} from "@/domain";
import type { HobbitAreaType } from "@/types";

/**
 * HobbitDotの色を取得
 * @param area - Hobbitのエリア
 * @param status - Hobbitのステータス
 * @returns HEXカラーコード
 */
export function getHobbitDotColor(
  area: HobbitAreaType,
  status: "active" | "completed" | "deleted" | "released"
): string {
  // リリース済みはグレー
  if (status === "released") {
    return "#9E9E9E";
  }
  // エリアに応じた色を返す
  return HOBBIT_AREAS[area].colors.text;
}

/**
 * 座標からエリアを計算
 * @param x - X座標（0-100%）
 * @param y - Y座標（0-100%）
 * @returns エリアタイプ
 */
export const calculateAreaFromPosition = getHobbitAreaFromPosition;

/**
 * Hobbitのデフォルト位置を計算
 */
export function getDefaultPosition(
  area: HobbitAreaType,
  index: number,
  totalInArea: number
): { x: number; y: number } {
  const base = HOBBIT_AREA_POSITIONS[area];
  const offset = (index - Math.floor(totalInArea / 2)) * 8;
  return { x: base.x + offset, y: base.y + (index % 2 === 0 ? 5 : -5) };
}
