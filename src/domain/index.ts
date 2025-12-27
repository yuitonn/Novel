/**
 * Domain Knowledge - ドメイン知識の集約
 * ビジネスロジックに関する定数・設定を一元管理
 */

// HobbitArea（Hobbitの領域）
export {
  getHobbitAreaColors,
  getHobbitAreaFromPosition,
  getHobbitAreaLabel,
  // 後方互換性のためのエイリアス（deprecated）
  getQuadrantColors,
  getQuadrantFromPosition,
  getQuadrantLabel,
  HOBBIT_AREA_LAYOUT,
  HOBBIT_AREA_POSITIONS,
  HOBBIT_AREAS,
  QUADRANT_LAYOUT,
  QUADRANT_POSITIONS,
  QUADRANTS,
} from "./hobbitArea";
export type {
  HobbitAreaColors,
  HobbitAreaConfig,
  // 後方互換性のためのエイリアス（deprecated）
  QuadrantColors,
  QuadrantConfig,
} from "./hobbitArea";

// Label（ラベル）
export { getLabelColors, getLabelList, NOVEL_LABELS } from "./label";
export type { LabelColors, LabelConfig } from "./label";
