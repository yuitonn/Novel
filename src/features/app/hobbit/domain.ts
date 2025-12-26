import { HOBBIT_AREA_POSITIONS } from "@/domain";
import type { HobbitAreaType } from "@/types";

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
