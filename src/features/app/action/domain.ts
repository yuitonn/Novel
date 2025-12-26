import type { HobbitAreaType } from "@/types";

/**
 * Action feature固有のHobbitArea設定
 * UI表示用のTailwindクラスを含む
 */
export interface ActionAreaConfig {
  gradient: string;
  border: string;
  text: string;
  subtext: string;
  badge: string;
  button: string;
  label: string;
  title: string;
  description: string;
  completeButton: string;
  showNovel: boolean;
}

/**
 * Action画面用のArea設定（design以外）
 */
const ACTION_AREA_STYLES: Record<
  Exclude<HobbitAreaType, "design">,
  Omit<ActionAreaConfig, "completeButton" | "showNovel">
> = {
  action: {
    gradient: "from-blue-50 to-blue-100/50",
    border: "border-blue-200/50",
    text: "text-blue-900",
    subtext: "text-blue-700",
    badge: "text-blue-700 border-blue-200",
    button: "from-blue-500 to-blue-400",
    label: "Action",
    title: "Action（実行）",
    description: "タスクを実行していきましょう",
  },
  leave_action: {
    gradient: "from-yellow-50 to-yellow-100/50",
    border: "border-yellow-200/50",
    text: "text-yellow-900",
    subtext: "text-yellow-700",
    badge: "text-yellow-700 border-yellow-200",
    button: "from-yellow-500 to-yellow-400",
    label: "Leave or Action",
    title: "Leave or Action（リリース）",
    description: "リリース作業を進めましょう",
  },
  hold_delete: {
    gradient: "from-purple-50 to-purple-100/50",
    border: "border-purple-200/50",
    text: "text-purple-900",
    subtext: "text-purple-700",
    badge: "text-purple-700 border-purple-200",
    button: "from-purple-500 to-purple-400",
    label: "Hold or delete",
    title: "Hold or delete（削除）",
    description: "タスクを整理しましょう",
  },
};

/**
 * Areaごとの動的設定
 */
const DYNAMIC_CONFIGS: Record<
  Exclude<HobbitAreaType, "design">,
  {
    completeButton: string | ((status: string) => string);
    showNovel: boolean | ((status: string) => boolean);
  }
> = {
  action: {
    completeButton: "完了する",
    showNovel: true,
  },
  leave_action: {
    completeButton: (s) => (s === "released" ? "完全完了" : "リリース完了"),
    showNovel: (s) => s === "released",
  },
  hold_delete: {
    completeButton: "完了する",
    showNovel: false,
  },
};

/**
 * Action画面用のArea設定を取得
 */
export function getActionAreaConfig(
  area: HobbitAreaType,
  status: string
): ActionAreaConfig | null {
  if (area === "design") return null;

  const baseConfig = ACTION_AREA_STYLES[area];
  const dynamicConfig = DYNAMIC_CONFIGS[area];

  return {
    ...baseConfig,
    completeButton:
      typeof dynamicConfig.completeButton === "function"
        ? dynamicConfig.completeButton(status)
        : dynamicConfig.completeButton,
    showNovel:
      typeof dynamicConfig.showNovel === "function"
        ? dynamicConfig.showNovel(status)
        : dynamicConfig.showNovel,
  };
}

/** @deprecated Use ActionAreaConfig instead */
export type ActionQuadrantConfig = ActionAreaConfig;
/** @deprecated Use getActionAreaConfig instead */
export const getActionQuadrantConfig = getActionAreaConfig;
