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
import {
  formatDate,
  getLabelColor,
  getQuadrantColor,
  getQuadrantLabel,
  truncateText,
} from "../domain";

interface NovelListViewProps {
  projectId: string;
  hobbits: Hobbit[];
  designs: Design[];
  novels: Novel[];
  onSelectNovel: (novelId: string) => void;
  onDeleteNovel: (novelId: string) => void;
}

export function NovelListView({
  projectId,
  hobbits,
  novels,
  onSelectNovel,
  onDeleteNovel,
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
              onDeleteNovel={(id) => setDeleteConfirmId(id)}
            />
          ))}
        </div>
      )}

      {deleteConfirmId && (
        <DeleteConfirmModal
          onConfirm={() => {
            onDeleteNovel(deleteConfirmId);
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
      <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-purple-200/50 bg-gradient-to-r from-purple-100 to-purple-50 px-8 py-4 shadow-lg">
        <BookOpen className="h-6 w-6 text-purple-600" />
        <h2 className="text-purple-900">完了したHobbitの記録</h2>
      </div>
      <p className="tracking-wide text-gray-600">
        あなたの成長の軌跡を振り返りましょう
      </p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-purple-300 bg-gradient-to-br from-purple-50 to-white py-32 text-center">
      <Sparkles className="mx-auto mb-4 h-16 w-16 text-purple-400" />
      <p className="mb-2 tracking-wide text-gray-500">
        まだ完了したHobbitがありません
      </p>
      <p className="text-sm tracking-wide text-gray-400">
        タスクを完了させて、成長の記録を残しましょう
      </p>
    </div>
  );
}

interface HobbitNovelCardProps {
  hobbit: Hobbit;
  novels: Novel[];
  onSelectNovel: (novelId: string) => void;
  onDeleteNovel: (novelId: string) => void;
}

function HobbitNovelCard({
  hobbit,
  novels,
  onSelectNovel,
  onDeleteNovel,
}: HobbitNovelCardProps) {
  const quadrantColor = getQuadrantColor(hobbit.quadrant);

  return (
    <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/95 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
      {/* Hobbit Header */}
      <div
        className="border-b border-gray-200/50 p-6"
        style={{ backgroundColor: `${quadrantColor.bg}40` }}
      >
        <div className="mb-3 flex items-start justify-between">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-3">
              <h3 className="text-gray-900">{hobbit.title}</h3>
              <span
                className="rounded-full px-3 py-1 text-sm tracking-wide"
                style={{
                  backgroundColor: quadrantColor.bg,
                  color: quadrantColor.text,
                  border: `1px solid ${quadrantColor.border}`,
                }}
              >
                {getQuadrantLabel(hobbit.quadrant)}
              </span>
            </div>
            {hobbit.description && (
              <p className="leading-relaxed tracking-wide text-gray-600">
                {hobbit.description}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(hobbit.updatedAt)}</span>
          </div>
        </div>
      </div>

      {/* Novels */}
      {novels.length > 0 ? (
        <div className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Tag className="h-4 w-4 text-purple-600" />
            <span className="text-sm tracking-wide text-gray-700">
              振り返り
            </span>
          </div>
          <div className="space-y-3">
            {novels.map((novel) => (
              <NovelItem
                key={novel.id}
                novel={novel}
                onSelect={() => onSelectNovel(novel.id)}
                onDelete={() => onDeleteNovel(novel.id)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="p-6 text-center text-sm text-gray-500">
          振り返りがまだ記録されていません
        </div>
      )}
    </div>
  );
}

interface NovelItemProps {
  novel: Novel;
  onSelect: () => void;
  onDelete: () => void;
}

function NovelItem({ novel, onSelect, onDelete }: NovelItemProps) {
  const labelColor = getLabelColor(novel.label);
  const truncatedNote = novel.note ? truncateText(novel.note, 100) : null;

  return (
    <div className="group relative w-full rounded-xl border border-gray-200/50 bg-gradient-to-r from-white to-gray-50/50 p-4 transition-all duration-300 hover:border-purple-300 hover:bg-purple-50/30 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <button
          className="flex min-w-0 flex-1 items-start gap-3 text-left"
          onClick={onSelect}
        >
          <span
            className="flex-shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-sm tracking-wide"
            style={{
              backgroundColor: labelColor.bg,
              color: labelColor.text,
              border: `1px solid ${labelColor.border}`,
            }}
          >
            {novel.label}
          </span>
          {truncatedNote && (
            <p className="line-clamp-2 flex-1 text-sm leading-relaxed tracking-wide text-gray-700">
              {truncatedNote}
            </p>
          )}
          <ChevronRight className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400 transition-colors group-hover:text-purple-600" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="flex-shrink-0 rounded-lg p-2 transition-colors hover:bg-red-50"
          title="削除"
        >
          <Trash2 className="h-4 w-4 text-gray-400 transition-colors hover:text-red-500" />
        </button>
      </div>
    </div>
  );
}

interface DeleteConfirmModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

function DeleteConfirmModal({ onConfirm, onCancel }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl md:p-8">
        <h3 className="mb-4 text-xl text-gray-900">
          この振り返りを削除しますか？
        </h3>
        <p className="mb-6 text-gray-600">この操作は取り消せません。</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-xl bg-gray-200 px-6 py-2.5 tracking-wide text-gray-700 transition-colors hover:bg-gray-300"
          >
            キャンセル
          </button>
          <button
            onClick={onConfirm}
            className="rounded-xl bg-gradient-to-r from-red-500 to-red-600 px-6 py-2.5 tracking-wide text-white transition-all hover:from-red-600 hover:to-red-700"
          >
            削除
          </button>
        </div>
      </div>
    </div>
  );
}
