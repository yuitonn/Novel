/**
 * Domain Knowledge - ドメイン知識の集約
 * ビジネスロジックに関する定数・設定を一元管理
 */

// HobbitArea（Hobbitの領域）
export {
  HOBBIT_AREAS,
  HOBBIT_AREA_LAYOUT,
  HOBBIT_AREA_POSITIONS,
  QUADRANTS,
  QUADRANT_LAYOUT,
  QUADRANT_POSITIONS,
  getHobbitAreaColors,
  getHobbitAreaFromPosition,
  getHobbitAreaLabel,
  // 後方互換性のためのエイリアス（deprecated）
  getQuadrantColors,
  getQuadrantFromPosition,
  getQuadrantLabel,
} from "./hobbitArea";
export type {
  HobbitAreaColors,
  HobbitAreaConfig,
  // 後方互換性のためのエイリアス（deprecated）
  QuadrantColors,
  QuadrantConfig,
} from "./hobbitArea";

// Label（ラベル）
export { NOVEL_LABELS, getLabelColors, getLabelList } from "./label";
export type { LabelColors, LabelConfig } from "./label";

// Theme（テーマ）
export {
  DARK_CLASSES,
  DARK_HOBBIT_AREA_COLORS,
  DARK_STATUS_COLORS,
  DARK_TEXT_COLORS,
  DARK_THEME_COLORS,
  getDarkHobbitAreaColors,
} from "./theme";
export type { DarkHobbitAreaColors } from "./theme";
