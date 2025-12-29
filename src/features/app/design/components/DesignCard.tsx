import type { Design } from "@/types";
import { FileText, Trash2 } from "lucide-react";

interface DesignCardProps {
  design: Design;
  onDelete: () => void;
}

export function DesignCard({ design, onDelete }: DesignCardProps) {
  return (
    <div className="rounded-3xl border-2 border-gray-200/50 bg-white/95 p-8 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-xl dark:border-[#3d3358] dark:bg-[#252035]">
      <div className="mb-6 flex items-start justify-between">
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-3">
            <FileText className="h-5 w-5 text-pink-600 dark:text-pink-400" />
            <h3 className="tracking-wide text-gray-900 dark:text-gray-100">
              {design.title}
            </h3>
          </div>
          {design.description && (
            <p className="ml-8 text-sm leading-relaxed tracking-wide text-gray-600 dark:text-gray-400">
              {design.description}
            </p>
          )}
        </div>
        <button
          onClick={onDelete}
          className="rounded-xl p-3 text-red-600 transition-all duration-300 hover:scale-110 hover:bg-red-100/80 dark:text-red-400 dark:hover:bg-red-900/30"
          title="削除"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-2">
        <p className="mb-3 text-sm tracking-wide text-gray-600 dark:text-gray-400">
          設計項目:
        </p>
        {design.items.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-3 rounded-2xl border border-gray-200/50 bg-gradient-to-r from-gray-50 to-white p-4 dark:border-[#3d3358] dark:from-[#1a1525] dark:to-[#252035]"
          >
            <div className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-pink-500"></div>
            <span className="flex-1 tracking-wide text-gray-900 dark:text-gray-100">
              {item.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
