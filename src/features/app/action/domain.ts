import type { QuadrantType } from "@/types";

export interface QuadrantConfig {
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

export const QUADRANT_CONFIGS: Record<
  Exclude<QuadrantType, "design">,
  Omit<QuadrantConfig, "completeButton" | "showNovel">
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
 * Quadrantごとの動的設定を取得
 */
const getQuadrantDynamicConfig = (
  quadrant: Exclude<QuadrantType, "design">,
  status: string
): { completeButton: string; showNovel: boolean } => {
  const configs: Record<
    Exclude<QuadrantType, "design">,
    {
      completeButton: string | ((s: string) => string);
      showNovel: boolean | ((s: string) => boolean);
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

  const config = configs[quadrant];
  return {
    completeButton:
      typeof config.completeButton === "function"
        ? config.completeButton(status)
        : config.completeButton,
    showNovel:
      typeof config.showNovel === "function"
        ? config.showNovel(status)
        : config.showNovel,
  };
};

export function getQuadrantConfig(
  quadrant: QuadrantType,
  status: string
): QuadrantConfig | null {
  if (quadrant === "design") return null;

  const baseConfig = QUADRANT_CONFIGS[quadrant];
  const dynamicConfig = getQuadrantDynamicConfig(quadrant, status);

  return {
    ...baseConfig,
    ...dynamicConfig,
  };
}
