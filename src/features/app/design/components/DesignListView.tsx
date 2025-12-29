import type { Hobbit } from "@/types";
import { PenTool } from "lucide-react";

interface DesignListViewProps {
  projectId: string;
  hobbits: Hobbit[];
  onSelectHobbit: (hobbitId: string) => void;
}

export function DesignListView({
  projectId,
  hobbits,
  onSelectHobbit,
}: DesignListViewProps) {
  const designHobbits = hobbits.filter(
    (h) => h.projectId === projectId && h.area === "design"
  );

  return (
    <div className="mx-auto max-w-5xl p-12">
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-pink-200/50 bg-gradient-to-r from-pink-100 to-pink-50 px-8 py-4 shadow-lg dark:border-pink-500/30 dark:from-pink-900/30 dark:to-pink-900/20">
          <PenTool className="h-6 w-6 text-pink-600 dark:text-pink-400" />
          <h2 className="text-pink-900 dark:text-pink-100">設計中のHobbit</h2>
        </div>
        <p className="tracking-wide text-gray-600 dark:text-gray-400">
          タスクを分解・設計して実行可能にしましょう
        </p>
      </div>

      {designHobbits.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-4">
          {designHobbits.map((hobbit) => (
            <DesignHobbitCard
              key={hobbit.id}
              hobbit={hobbit}
              onSelect={() => onSelectHobbit(hobbit.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-pink-300 bg-gradient-to-br from-pink-50 to-white py-32 text-center dark:border-pink-500/30 dark:from-pink-900/20 dark:to-[#252035]">
      <PenTool className="mx-auto mb-4 h-16 w-16 text-pink-400" />
      <p className="mb-2 tracking-wide text-gray-500 dark:text-gray-400">
        まだ設計中のHobbitがありません
      </p>
      <p className="text-sm tracking-wide text-gray-400 dark:text-gray-500">
        Hobbitマトリクスから設計を開始しましょう
      </p>
    </div>
  );
}

interface DesignHobbitCardProps {
  hobbit: Hobbit;
  onSelect: () => void;
}

function DesignHobbitCard({ hobbit, onSelect }: DesignHobbitCardProps) {
  return (
    <button
      onClick={onSelect}
      className="w-full overflow-hidden rounded-3xl border border-white/60 bg-white/95 text-left shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.01] hover:shadow-xl dark:border-[#3d3358] dark:bg-[#252035]"
    >
      <div className="border-b border-pink-200/50 bg-gradient-to-r from-pink-50 to-pink-100/50 p-6 dark:border-pink-500/20 dark:from-pink-900/30 dark:to-pink-900/20">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="flex-1 text-gray-900 dark:text-gray-100">
            {hobbit.title}
          </h3>
          <div className="rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm tracking-wide text-pink-700 shadow-sm dark:border-pink-500/30 dark:bg-pink-900/50 dark:text-pink-300">
            Design
          </div>
        </div>
        {hobbit.description && (
          <p className="leading-relaxed tracking-wide text-pink-700 dark:text-pink-300">
            {hobbit.description}
          </p>
        )}
      </div>
    </button>
  );
}
