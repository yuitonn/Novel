import type { Design } from "@/types";
import { CheckCircle2, Circle } from "lucide-react";

interface DesignCardProps {
  design: Design;
  onToggleItem: (designId: string, itemId: string) => void;
}

export function DesignCard({ design, onToggleItem }: DesignCardProps) {
  const designCompleted = design.items.every((item) => item.completed);

  return (
    <div
      className={`rounded-3xl border-2 p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-xl ${
        designCompleted
          ? "border-green-300/50 bg-gradient-to-br from-green-50 to-emerald-50/50 dark:border-green-500/30 dark:from-green-900/30 dark:to-emerald-900/20"
          : "border-gray-200/50 bg-white/95 dark:border-[#3d3358] dark:bg-[#252035]"
      }`}
    >
      <h4
        className={`mb-4 tracking-wide ${designCompleted ? "text-green-900 dark:text-green-100" : "text-gray-900 dark:text-gray-100"}`}
      >
        {design.title}
      </h4>
      {design.description && (
        <p
          className={`mb-4 text-sm tracking-wide ${designCompleted ? "text-green-700 dark:text-green-300" : "text-gray-600 dark:text-gray-400"}`}
        >
          {design.description}
        </p>
      )}
      <div className="space-y-3">
        {design.items.map((item) => (
          <button
            key={item.id}
            onClick={() => onToggleItem(design.id, item.id)}
            className="flex w-full items-start gap-4 rounded-2xl p-4 text-left shadow-sm transition-all duration-300 hover:bg-gray-100/60 hover:shadow-md dark:hover:bg-[#3a3055]"
          >
            {item.completed ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600 dark:text-green-400" />
            ) : (
              <Circle className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400" />
            )}
            <span
              className={`flex-1 tracking-wide ${item.completed ? "text-gray-500 line-through dark:text-gray-500" : "text-gray-900 dark:text-gray-100"}`}
            >
              {item.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
