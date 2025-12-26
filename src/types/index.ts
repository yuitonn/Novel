export type HobbitAreaType =
  | "design"
  | "action"
  | "hold_delete"
  | "leave_action";

/** @deprecated Use HobbitAreaType instead */
export type QuadrantType = HobbitAreaType;
export type NovelLabelType =
  | "学んだ"
  | "挑戦"
  | "リトライ"
  | "分析"
  | "達成"
  | "感謝";

export interface Project {
  id: string;
  name: string;
  do: string;
  createdAt: number;
  updatedAt: number;
}

export interface Hobbit {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  area: HobbitAreaType;
  hasDesign: boolean;
  isLeft: boolean;
  leftToNote?: string;
  status: "active" | "completed" | "deleted" | "released"; // 'released'はLeave or Actionの第1段階完了
  position?: { x: number; y: number };
  checkItems?: HobbitCheckItem[]; // Hold or deleteとLeave or Action用のシンプルなチェックリスト
  createdAt: number;
  updatedAt: number;
}

export interface HobbitCheckItem {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export interface Design {
  id: string;
  hobbitId: string;
  title: string;
  description?: string;
  items: DesignItem[];
  createdAt: number;
  updatedAt: number;
}

export interface DesignItem {
  id: string;
  title: string;
  order: number;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Novel {
  id: string;
  hobbitId: string;
  designId: string;
  label: NovelLabelType;
  note?: string;
  content?: string; // マークダウンコンテンツ
  isPublished?: boolean; // 公開状態
  publishedAt?: number; // 公開日時
  createdAt: number;
  updatedAt?: number;
}

// Router types
export * from "./router";
