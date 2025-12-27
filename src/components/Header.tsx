import { useTheme } from "@/hooks/useTheme";
import type { Project } from "@/types";
import {
  ListChecks,
  PenTool,
  Plus,
  Projector,
  Settings,
  Sparkles,
} from "lucide-react";
import { useMemo } from "react";

interface HeaderProps {
  currentView: "project" | "hobbit" | "design" | "novel" | "settings";
  selectedProject?: Project;
  onAddClick?: () => void;
}

export function Header({
  currentView,
  selectedProject,
  onAddClick,
}: HeaderProps) {
  const { isDark } = useTheme();

  const getSectionInfo = () => {
    switch (currentView) {
      case "project":
        return {
          icon: Projector,
          title: "Projector",
          description: "プロジェクトを管理",
          color: "from-blue-100 to-blue-50",
          iconColor: "text-blue-600",
          borderColor: "border-blue-200/50",
        };
      case "hobbit":
        return {
          icon: ListChecks,
          title: "Hobbit",
          description: "タスクマトリクス",
          color: "from-purple-100 to-purple-50",
          iconColor: "text-purple-600",
          borderColor: "border-purple-200/50",
        };
      case "design":
        return {
          icon: PenTool,
          title: "Design",
          description: "設計と準備",
          color: "from-pink-100 to-pink-50",
          iconColor: "text-pink-600",
          borderColor: "border-pink-200/50",
        };
      case "novel":
        return {
          icon: Sparkles,
          title: "Novel",
          description: "成果を記録",
          color: "from-yellow-100 to-yellow-50",
          iconColor: "text-yellow-600",
          borderColor: "border-yellow-200/50",
        };
      case "settings":
        return {
          icon: Settings,
          title: "Settings",
          description: "アカウント設定",
          color: "from-gray-100 to-gray-50",
          iconColor: "text-gray-600",
          borderColor: "border-gray-200/50",
        };
      default:
        return {
          icon: Projector,
          title: "",
          description: "",
          color: "from-gray-100 to-gray-50",
          iconColor: "text-gray-600",
          borderColor: "border-gray-200/50",
        };
    }
  };

  const sectionInfo = getSectionInfo();
  const Icon = sectionInfo.icon;

  const headerStyle = useMemo(
    () =>
      [
        "px-6 pt-14 backdrop-blur-sm",
        isDark
          ? "bg-dark-bg"
          : "bg-gradient-to-br from-blue-50/30 via-purple-50/20 to-pink-50/30",
      ].join(" "),
    [isDark]
  );

  const titleStyle = useMemo(
    () =>
      ["tracking-wide", isDark ? "text-dark-text" : "text-gray-900"].join(" "),
    [isDark]
  );

  const descriptionStyle = useMemo(
    () =>
      [
        "mt-0.5 text-sm tracking-wide",
        isDark ? "text-gray-400" : "text-gray-600",
      ].join(" "),
    [isDark]
  );

  return (
    <header className={headerStyle}>
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Section Info with Icon */}
        <div className="flex items-center gap-4">
          <div
            className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${sectionInfo.color} flex items-center justify-center border shadow-lg ${sectionInfo.borderColor}`}
          >
            <Icon className={`h-7 w-7 ${sectionInfo.iconColor}`} />
          </div>

          <div className="flex flex-col">
            <h1 className={titleStyle}>{sectionInfo.title}</h1>
            <p className={descriptionStyle}>{sectionInfo.description}</p>
          </div>
        </div>

        {/* Action Button */}
        {onAddClick && (
          <button
            onClick={onAddClick}
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-4 py-2.5 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-7 md:py-3.5"
          >
            <Plus className="h-4 w-4 md:h-5 md:w-5" />
            <span className="whitespace-nowrap text-sm tracking-wide md:text-base">
              新規作成
            </span>
          </button>
        )}
      </div>
    </header>
  );
}
