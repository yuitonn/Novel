import {
  ListChecks,
  PenTool,
  Projector,
  Settings,
  Sparkles,
} from "lucide-react";
import type { SectionInfo, ViewType } from "./types";

export const SECTION_INFO_MAP: Record<ViewType, SectionInfo> = {
  project: {
    icon: Projector,
    title: "Projector",
    description: "プロジェクトを管理",
    color: "from-blue-100 to-blue-50",
    iconColor: "text-blue-600",
    borderColor: "border-blue-200/50",
  },
  hobbit: {
    icon: ListChecks,
    title: "Hobbit",
    description: "タスクマトリクス",
    color: "from-purple-100 to-purple-50",
    iconColor: "text-purple-600",
    borderColor: "border-purple-200/50",
  },
  design: {
    icon: PenTool,
    title: "Design",
    description: "設計と準備",
    color: "from-pink-100 to-pink-50",
    iconColor: "text-pink-600",
    borderColor: "border-pink-200/50",
  },
  novel: {
    icon: Sparkles,
    title: "Novel",
    description: "成果を記録",
    color: "from-yellow-100 to-yellow-50",
    iconColor: "text-yellow-600",
    borderColor: "border-yellow-200/50",
  },
  settings: {
    icon: Settings,
    title: "Settings",
    description: "アカウント設定",
    color: "from-gray-100 to-gray-50",
    iconColor: "text-gray-600",
    borderColor: "border-gray-200/50",
  },
};
