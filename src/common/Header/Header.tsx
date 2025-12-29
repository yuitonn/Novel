import { Plus } from "lucide-react";
import { SECTION_INFO_MAP } from "./domain";
import type { HeaderProps } from "./types";

export function Header({ currentView, onAddClick }: HeaderProps) {
  const sectionInfo = SECTION_INFO_MAP[currentView];
  const Icon = sectionInfo.icon;

  return (
    <header className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-6 pt-14 dark:from-[#1a1525] dark:via-[#1a1525] dark:to-[#1a1525]">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-4">
          <div
            className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${sectionInfo.color} flex items-center justify-center border shadow-lg ${sectionInfo.borderColor} dark:border-[#3d3358] dark:from-[#3a3055] dark:to-[#3a3055]`}
          >
            <Icon className={`h-7 w-7 ${sectionInfo.iconColor}`} />
          </div>

          <div className="flex flex-col">
            <h1 className="tracking-wide text-gray-900 dark:text-gray-100">
              {sectionInfo.title}
            </h1>
            <p className="mt-0.5 text-sm tracking-wide text-gray-600 dark:text-gray-400">
              {sectionInfo.description}
            </p>
          </div>
        </div>

        {onAddClick && (
          <button
            onClick={onAddClick}
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-4 py-2.5 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-7 md:py-3.5"
          >
            <Plus className="h-4 w-4 md:h-5 md:w-5" />
            <span className="text-sm tracking-wide whitespace-nowrap md:text-base">
              新規作成
            </span>
          </button>
        )}
      </div>
    </header>
  );
}
