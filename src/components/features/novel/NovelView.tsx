import React, { useState } from 'react';
import { BookOpen, Calendar, Tag, Sparkles, ChevronRight, Trash2 } from 'lucide-react';
import type { Hobbit, Design, Novel } from '../../../types';

interface NovelViewProps {
  projectId: string;
  hobbits: Hobbit[];
  designs: Design[];
  novels: Novel[];
  onSelectNovel: (novelId: string) => void;
  onDeleteNovel: (novelId: string) => void;
}

export function NovelView({
  projectId,
  hobbits,
  designs,
  novels,
  onSelectNovel,
  onDeleteNovel,
}: NovelViewProps) {
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // 完了したHobbitのみ表示
  const completedHobbits = hobbits.filter(
    (h) => h.projectId === projectId && h.status === 'completed'
  );

  const getHobbitNovels = (hobbitId: string) => {
    return novels.filter((n) => n.hobbitId === hobbitId);
  };

  const getQuadrantColor = (quadrant: string) => {
    switch (quadrant) {
      case 'design':
        return { bg: '#FCE4EC', border: '#F8BBD0', text: '#C2185B' };
      case 'action':
        return { bg: '#E3F2FD', border: '#90CAF9', text: '#1976D2' };
      case 'hold_delete':
        return { bg: '#F3E5F5', border: '#CE93D8', text: '#7B1FA2' };
      case 'leave_action':
        return { bg: '#FFF9C4', border: '#FFF59D', text: '#F57C00' };
      default:
        return { bg: '#F5F5F5', border: '#E0E0E0', text: '#666' };
    }
  };

  const getLabelColor = (label: string): { bg: string; border: string; text: string } => {
    switch (label) {
      case '学んだ':
        return { bg: '#E8F5E9', border: '#A5D6A7', text: '#2E7D32' };
      case '挑戦':
        return { bg: '#FFF3E0', border: '#FFCC80', text: '#E65100' };
      case 'リトライ':
        return { bg: '#FCE4EC', border: '#F48FB1', text: '#C2185B' };
      case '分析':
        return { bg: '#E1F5FE', border: '#81D4FA', text: '#0277BD' };
      case '達成':
        return { bg: '#F3E5F5', border: '#CE93D8', text: '#6A1B9A' };
      case '感謝':
        return { bg: '#FFF9C4', border: '#FFF59D', text: '#F57F17' };
      default:
        return { bg: '#F5F5F5', border: '#E0E0E0', text: '#666' };
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-12">
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-100 to-purple-50 rounded-full shadow-lg border border-purple-200/50 mb-4">
          <BookOpen className="w-6 h-6 text-purple-600" />
          <h2 className="text-purple-900">完了したHobbitの記録</h2>
        </div>
        <p className="text-gray-600 tracking-wide">あなたの成長の軌跡を振り返りましょう</p>
      </div>

      {completedHobbits.length === 0 ? (
        <div className="text-center py-32 bg-gradient-to-br from-purple-50 to-white border-2 border-dashed border-purple-300 rounded-3xl">
          <Sparkles className="w-16 h-16 text-purple-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-2 tracking-wide">まだ完了したHobbitがありません</p>
          <p className="text-sm text-gray-400 tracking-wide">
            タスクを完了させて、成長の記録を残しましょう
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {completedHobbits.map((hobbit) => {
            const hobbitNovels = getHobbitNovels(hobbit.id);
            const quadrantColor = getQuadrantColor(hobbit.quadrant);

            return (
              <div
                key={hobbit.id}
                className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-lg border border-white/60 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Hobbit Header */}
                <div
                  className="p-6 border-b border-gray-200/50"
                  style={{
                    backgroundColor: `${quadrantColor.bg}40`,
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-gray-900">{hobbit.title}</h3>
                        <span
                          className="px-3 py-1 rounded-full text-sm tracking-wide"
                          style={{
                            backgroundColor: quadrantColor.bg,
                            color: quadrantColor.text,
                            border: `1px solid ${quadrantColor.border}`,
                          }}
                        >
                          {hobbit.quadrant === 'design'
                            ? 'Design'
                            : hobbit.quadrant === 'action'
                              ? 'Action'
                              : hobbit.quadrant === 'hold_delete'
                                ? 'Hold or delete'
                                : 'Leave or Action'}
                        </span>
                      </div>
                      {hobbit.description && (
                        <p className="text-gray-600 leading-relaxed tracking-wide">
                          {hobbit.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(hobbit.updatedAt)}</span>
                    </div>
                  </div>
                </div>

                {/* Hobbit Novels */}
                {hobbitNovels.length > 0 && (
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Tag className="w-4 h-4 text-purple-600" />
                      <span className="text-sm text-gray-700 tracking-wide">振り返り</span>
                    </div>
                    <div className="space-y-3">
                      {hobbitNovels.map((novel) => {
                        const labelColor = getLabelColor(novel.label);
                        // 部分表示用にnoteを切り詰める（100文字まで）
                        const truncatedNote =
                          novel.note && novel.note.length > 100
                            ? novel.note.substring(0, 100) + '...'
                            : novel.note;
                        return (
                          <div
                            key={novel.id}
                            className="w-full bg-gradient-to-r from-white to-gray-50/50 rounded-xl p-4 border border-gray-200/50 hover:border-purple-300 hover:bg-purple-50/30 transition-all duration-300 hover:shadow-md group relative"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <button
                                className="flex items-start gap-3 flex-1 min-w-0 text-left"
                                onClick={() => onSelectNovel(novel.id)}
                              >
                                <span
                                  className="px-3 py-1 rounded-full text-sm tracking-wide whitespace-nowrap flex-shrink-0"
                                  style={{
                                    backgroundColor: labelColor.bg,
                                    color: labelColor.text,
                                    border: `1px solid ${labelColor.border}`,
                                  }}
                                >
                                  {novel.label}
                                </span>
                                {truncatedNote && (
                                  <p className="text-sm text-gray-700 leading-relaxed tracking-wide flex-1 line-clamp-2">
                                    {truncatedNote}
                                  </p>
                                )}
                                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors flex-shrink-0 mt-0.5" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDeleteConfirmId(novel.id);
                                }}
                                className="p-2 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                                title="削除"
                              >
                                <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {hobbitNovels.length === 0 && (
                  <div className="p-6 text-center text-sm text-gray-500">
                    振り返りがまだ記録されていません
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl max-w-md w-full">
            <h3 className="text-xl text-gray-900 mb-4">この振り返りを削除しますか？</h3>
            <p className="text-gray-600 mb-6">この操作は取り消せません。</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl transition-colors tracking-wide"
              >
                キャンセル
              </button>
              <button
                onClick={() => {
                  console.log('Deleting novel from NovelView:', deleteConfirmId);
                  onDeleteNovel(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
                className="px-6 py-2.5 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl transition-all tracking-wide"
              >
                削除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
