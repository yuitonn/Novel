/**
 * Theme Domain - テーマ関連の定数・設定を一元管理
 *
 * 注意: これらの値は src/styles/globals.css の @theme inline と同期しています。
 * 色を変更する場合は両方を更新してください。
 */

/**
 * ダークモードの基本色（Deep Purple テーマ）
 * Tailwindクラス: dark:bg-dark-main, dark:bg-dark-card, etc.
 */
export const DARK_THEME_COLORS = {
  /** メイン背景色 - Tailwind: dark:bg-dark-main */
  background: "#1a1525",
  /** カード・サイドバー背景色 - Tailwind: dark:bg-dark-card */
  card: "#252035",
  /** ホバー・アクセント色 - Tailwind: dark:bg-dark-hover */
  hover: "#3a3055",
  /** ボーダー色 - Tailwind: dark:border-dark-border */
  border: "#3d3358",
  /** アクティブ・選択色 - Tailwind: dark:bg-dark-active */
  active: "#4a4068",
} as const;

/**
 * ダークモードのテキスト色
 * Tailwindクラス: dark:text-dark-text, dark:text-dark-text-secondary
 */
export const DARK_TEXT_COLORS = {
  /** 見出し・強調テキスト - Tailwind: dark:text-dark-text */
  primary: "#e8e4f0",
  /** 本文テキスト - Tailwind: dark:text-dark-text-secondary */
  secondary: "#a8a0c0",
  /** 控えめなテキスト */
  muted: "#8a8298",
} as const;

/**
 * ダークモード用のHobbitArea色設定
 */
export interface DarkHobbitAreaColors {
  /** グラデーション開始色 */
  fromBg: string;
  /** グラデーション終了色 */
  toBg: string;
  /** ボーダー色 */
  border: string;
  /** テキスト色 */
  text: string;
  /** サブテキスト色 */
  subtext: string;
  /** バッジ背景色 */
  badgeBg: string;
}

/**
 * ダークモード用のHobbitArea色定義
 */
export const DARK_HOBBIT_AREA_COLORS: Record<string, DarkHobbitAreaColors> = {
  design: {
    fromBg: "rgba(194, 24, 91, 0.2)", // pink-900/20
    toBg: "rgba(194, 24, 91, 0.1)",
    border: "rgba(244, 143, 177, 0.3)", // pink-500/30
    text: "#f9a8d4", // pink-300
    subtext: "#f472b6", // pink-400
    badgeBg: "rgba(157, 23, 77, 0.5)", // pink-900/50
  },
  action: {
    fromBg: "rgba(30, 64, 175, 0.3)", // blue-900/30
    toBg: "rgba(30, 64, 175, 0.2)",
    border: "rgba(96, 165, 250, 0.2)", // blue-500/20
    text: "#93c5fd", // blue-300
    subtext: "#60a5fa", // blue-400
    badgeBg: "rgba(30, 58, 138, 0.5)", // blue-900/50
  },
  hold_delete: {
    fromBg: "rgba(88, 28, 135, 0.3)", // purple-900/30
    toBg: "rgba(88, 28, 135, 0.2)",
    border: "rgba(168, 85, 247, 0.2)", // purple-500/20
    text: "#c4b5fd", // purple-300
    subtext: "#a78bfa", // purple-400
    badgeBg: "rgba(88, 28, 135, 0.5)", // purple-900/50
  },
  leave_action: {
    fromBg: "rgba(120, 53, 15, 0.3)", // yellow-900/30
    toBg: "rgba(120, 53, 15, 0.2)",
    border: "rgba(250, 204, 21, 0.2)", // yellow-500/20
    text: "#fde047", // yellow-300
    subtext: "#facc15", // yellow-400
    badgeBg: "rgba(113, 63, 18, 0.5)", // yellow-900/50
  },
};

/**
 * ダークモード用のステータスカラー（統計カード用）
 */
export const DARK_STATUS_COLORS = {
  blue: {
    fromBg: "rgba(30, 64, 175, 0.3)",
    toBg: "rgba(30, 64, 175, 0.2)",
    border: "rgba(96, 165, 250, 0.2)",
    text: "#93c5fd",
    subtext: "#60a5fa",
    number: "#dbeafe",
  },
  green: {
    fromBg: "rgba(20, 83, 45, 0.3)",
    toBg: "rgba(20, 83, 45, 0.2)",
    border: "rgba(34, 197, 94, 0.2)",
    text: "#86efac",
    subtext: "#4ade80",
    number: "#dcfce7",
  },
  yellow: {
    fromBg: "rgba(120, 53, 15, 0.3)",
    toBg: "rgba(120, 53, 15, 0.2)",
    border: "rgba(250, 204, 21, 0.2)",
    text: "#fde047",
    subtext: "#facc15",
    number: "#fef9c3",
  },
  pink: {
    fromBg: "rgba(157, 23, 77, 0.3)",
    toBg: "rgba(157, 23, 77, 0.2)",
    border: "rgba(236, 72, 153, 0.2)",
    text: "#f9a8d4",
    subtext: "#f472b6",
    number: "#fce7f3",
  },
  purple: {
    fromBg: "rgba(88, 28, 135, 0.3)",
    toBg: "rgba(88, 28, 135, 0.2)",
    border: "rgba(168, 85, 247, 0.2)",
    text: "#c4b5fd",
    subtext: "#a78bfa",
    number: "#f3e8ff",
  },
} as const;

/**
 * Tailwindクラス用のダークモード色文字列
 * コンポーネントで直接使用可能
 *
 * 注意: これらはTailwindカスタムカラー（globals.css @theme inline）を使用
 */
export const DARK_CLASSES = {
  bg: {
    main: "dark:bg-dark-main",
    card: "dark:bg-dark-card",
    hover: "dark:bg-dark-hover",
    active: "dark:bg-dark-active",
    input: "dark:bg-dark-main",
  },
  border: {
    default: "dark:border-dark-border",
  },
  text: {
    primary: "dark:text-dark-text",
    secondary: "dark:text-dark-text-secondary",
    muted: "dark:text-gray-400",
  },
  hover: {
    bg: "dark:hover:bg-dark-hover",
    bgActive: "dark:hover:bg-dark-active",
  },
  gradient: {
    fromMain: "dark:from-dark-main",
    viaMain: "dark:via-dark-main",
    toMain: "dark:to-dark-main",
    fromCard: "dark:from-dark-card",
    toCard: "dark:to-dark-card",
    fromHover: "dark:from-dark-hover",
    toHover: "dark:to-dark-hover",
  },
} as const;

/**
 * ダークモードのHobbitArea色を取得
 */
export function getDarkHobbitAreaColors(area: string): DarkHobbitAreaColors {
  return (
    DARK_HOBBIT_AREA_COLORS[area] || {
      fromBg: DARK_THEME_COLORS.card,
      toBg: DARK_THEME_COLORS.background,
      border: DARK_THEME_COLORS.border,
      text: DARK_TEXT_COLORS.primary,
      subtext: DARK_TEXT_COLORS.secondary,
      badgeBg: DARK_THEME_COLORS.hover,
    }
  );
}
