import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import {
  getHobbitAreaColors,
  getHobbitAreaLabel,
  getLabelColors,
} from "@/domain";
import type { Design, Hobbit, Novel } from "@/types";
import {
  BookOpen,
  Calendar,
  ChevronRight,
  Sparkles,
  Tag,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { formatDate, truncateText } from "../domain";

interface NovelListViewProps {
  projectId: string;
  hobbits: Hobbit[];
  designs: Design[];
  novels: Novel[];
  onSelectNovel: (novelId: string) => void;
  onDeleteHobbit: (hobbitId: string) => void;
}

export function NovelListView({
  projectId,
  hobbits,
  novels,
  onSelectNovel,
  onDeleteHobbit,
}: NovelListViewProps) {
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const completedHobbits = hobbits.filter(
    (h) => h.projectId === projectId && h.status === "completed"
  );

  const getHobbitNovels = (hobbitId: string) => {
    return novels.filter((n) => n.hobbitId === hobbitId);
  };

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-12">
      <Header />

      {completedHobbits.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-6">
          {completedHobbits.map((hobbit) => (
            <HobbitNovelCard
              key={hobbit.id}
              hobbit={hobbit}
              novels={getHobbitNovels(hobbit.id)}
              onSelectNovel={onSelectNovel}
              onDeleteHobbit={(id) => setDeleteConfirmId(id)}
            />
          ))}
        </div>
      )}

      {deleteConfirmId && (
        <DeleteConfirmModal
          title="このHobbit"
          message="関連する振り返りも一緒に削除されます。この操作は取り消せません。"
          onConfirm={() => {
            onDeleteHobbit(deleteConfirmId);
            setDeleteConfirmId(null);
          }}
          onCancel={() => setDeleteConfirmId(null)}
        />
      )}
    </div>
  );
}

function Header() {
  return (
    <div className="mb-12 text-center">
      <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-purple-200/50 bg-gradient-to-r from-purple-100 to-purple-50 px-8 py-4 shadow-lg dark:border-purple-500/30 dark:from-purple-900/30 dark:to-purple-900/20">
        <BookOpen className="h-6 w-6 text-purple-600 dark:text-purple-400" />
        <h2 className="text-purple-900 dark:text-purple-100">
          完了したHobbitの記録
        </h2>
      </div>
      <p className="tracking-wide text-gray-600 dark:text-gray-400">
        あなたの成長の軌跡を振り返りましょう
      </p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-purple-300 bg-gradient-to-br from-purple-50 to-white py-32 text-center dark:border-purple-500/30 dark:from-purple-900/20 dark:to-[#252035]">
      <Sparkles className="mx-auto mb-4 h-16 w-16 text-purple-400" />
      <p className="mb-2 tracking-wide text-gray-500 dark:text-gray-400">
        まだ完了したHobbitがありません
      </p>
      <p className="text-sm tracking-wide text-gray-400 dark:text-gray-500">
        タスクを完了させて、成長の記録を残しましょう
      </p>
    </div>
  );
}

interface HobbitNovelCardProps {
  hobbit: Hobbit;
  novels: Novel[];
  onSelectNovel: (novelId: string) => void;
  onDeleteHobbit: (hobbitId: string) => void;
}

function HobbitNovelCard({
  hobbit,
  novels,
  onSelectNovel,
  onDeleteHobbit,
}: HobbitNovelCardProps) {
  const areaColors = getHobbitAreaColors(hobbit.area);

  return (
    <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/95 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl dark:border-[#3d3358] dark:bg-[#252035]">
      {/* Hobbit Header */}
      <div className="border-b border-gray-200/50 bg-purple-50/50 p-6 dark:border-[#3d3358] dark:bg-[#3a3055]/50">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-3">
              <h3 className="text-gray-900 dark:text-gray-100">
                {hobbit.title}
              </h3>
              <span
                className="rounded-full px-3 py-1 text-sm tracking-wide"
                style={{
                  backgroundColor: areaColors.bg,
                  color: areaColors.text,
                  border: `1px solid ${areaColors.border}`,
                }}
              >
                {getHobbitAreaLabel(hobbit.area)}
              </span>
            </div>
            {hobbit.description && (
              <p className="leading-relaxed tracking-wide text-gray-600 dark:text-gray-400">
                {hobbit.description}
              </p>
            )}
          </div>
          {/* 日時と削除ボタン */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(hobbit.updatedAt)}</span>
            </div>
            <button
              onClick={() => onDeleteHobbit(hobbit.id)}
              className="rounded-lg p-2 transition-colors hover:bg-red-50 dark:hover:bg-red-900/30"
              title="Hobbitを削除"
            >
              <Trash2 className="h-4 w-4 text-gray-400 transition-colors hover:text-red-500 dark:hover:text-red-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Novels */}
      {novels.length > 0 ? (
        <div className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Tag className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            <span className="text-sm tracking-wide text-gray-700 dark:text-gray-300">
              振り返り
            </span>
          </div>
          <div className="space-y-3">
            {novels.map((novel) => (
              <NovelItem
                key={novel.id}
                novel={novel}
                onSelect={() => onSelectNovel(novel.id)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
          振り返りがまだ記録されていません
        </div>
      )}
    </div>
  );
}

interface NovelItemProps {
  novel: Novel;
  onSelect: () => void;
}

function NovelItem({ novel, onSelect }: NovelItemProps) {
  const labelColor = getLabelColors(novel.label);
  const truncatedNote = novel.note ? truncateText(novel.note, 100) : null;

  return (
    <button
      className="group relative w-full rounded-xl border border-gray-200/50 bg-gradient-to-r from-white to-gray-50/50 p-4 text-left transition-all duration-300 hover:border-purple-300 hover:bg-purple-50/30 hover:shadow-md dark:border-[#3d3358] dark:from-[#1a1525] dark:to-[#252035] dark:hover:border-purple-500/50 dark:hover:bg-purple-900/20"
      onClick={onSelect}
    >
      <div className="flex items-start gap-3">
        <span
          className="flex-shrink-0 rounded-full px-3 py-1 text-sm tracking-wide whitespace-nowrap"
          style={{
            backgroundColor: labelColor.bg,
            color: labelColor.text,
            border: `1px solid ${labelColor.border}`,
          }}
        >
          {novel.label}
        </span>
        {truncatedNote && (
          <p className="line-clamp-2 flex-1 text-sm leading-relaxed tracking-wide text-gray-700 dark:text-gray-300">
            {truncatedNote}
          </p>
        )}
        <ChevronRight className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400 transition-colors group-hover:text-purple-600 dark:group-hover:text-purple-400" />
      </div>
    </button>
  );
}
