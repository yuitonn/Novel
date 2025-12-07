import React, { useState } from 'react';
import { Folder, Calendar, Edit2, TrendingUp, Trash2 } from 'lucide-react';
import type { Project, Hobbit, Novel } from '../../../types';

interface ProjectDetailProps {
  project: Project | null;
  hobbits: Hobbit[];
  novels: Novel[];
  onUpdateProject: (id: string, updates: Partial<Project>) => void;
  onDeleteProject: (id: string) => void;
}

export function ProjectDetail({
  project,
  hobbits,
  novels,
  onUpdateProject,
  onDeleteProject,
}: ProjectDetailProps) {
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [editedGoal, setEditedGoal] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!project) {
    return (
      <div className="p-10 h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-purple-100 to-pink-50 flex items-center justify-center">
            <Folder className="w-10 h-10 text-purple-400" />
          </div>
          <h3 className="text-gray-400 tracking-wide mb-2">プロジェクトが選択されていません</h3>
          <p className="text-sm text-gray-400">サイドバーからプロジェクトを選択してください</p>
        </div>
      </div>
    );
  }

  const handleStartEdit = () => {
    setEditedGoal(project.do);
    setIsEditingGoal(true);
  };

  const handleSaveGoal = () => {
    if (editedGoal.trim()) {
      onUpdateProject(project.id, { do: editedGoal.trim() });
    }
    setIsEditingGoal(false);
  };

  const handleCancelEdit = () => {
    setIsEditingGoal(false);
    setEditedGoal('');
  };

  // 統計情報の計算
  const activeHobbits = hobbits.filter((h) => h.status === 'active' || h.status === 'released');
  const completedHobbits = hobbits.filter((h) => h.status === 'completed');
  const designQuadrantHobbits = activeHobbits.filter((h) => h.quadrant === 'design');
  const actionQuadrantHobbits = activeHobbits.filter((h) => h.quadrant === 'action');

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="p-4 md:p-10 h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* Main Container */}
        <div className="bg-white/90 backdrop-blur-sm p-6 md:p-12 rounded-3xl shadow-xl border border-white/60 relative">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center shadow-md">
                <Folder className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-gray-900 tracking-wide">{project.name}</h2>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>作成日: {formatDate(project.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Goal Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800 tracking-wide flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-pink-500" />
                プロジェクトの目標
              </h3>
              {!isEditingGoal && (
                <button
                  onClick={handleStartEdit}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <Edit2 className="w-4 h-4 text-gray-500" />
                </button>
              )}
            </div>

            {isEditingGoal ? (
              <div className="space-y-4">
                <textarea
                  value={editedGoal}
                  onChange={(e) => setEditedGoal(e.target.value)}
                  className="w-full px-6 py-4 bg-white border border-purple-200/50 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300/50 resize-none tracking-wide leading-relaxed"
                  rows={4}
                  placeholder="プロジェクトの目標を入力してください"
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleSaveGoal}
                    className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 tracking-wide"
                  >
                    保存
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors tracking-wide"
                  >
                    キャンセル
                  </button>
                </div>
              </div>
            ) : (
              <div className="px-8 py-6 bg-gradient-to-br from-purple-50 to-pink-50/50 rounded-2xl border border-purple-200/30">
                <p className="text-gray-700 tracking-wide leading-relaxed whitespace-pre-wrap">
                  {project.do || '目標が設定されていません'}
                </p>
              </div>
            )}
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {/* Active Hobbits */}
            <div className="p-4 md:p-6 bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl border border-blue-200/30">
              <div className="text-xs md:text-sm text-blue-700 tracking-wide mb-2">
                進行中のHobbit
              </div>
              <div className="text-2xl md:text-3xl text-blue-900">{activeHobbits.length}</div>
              <div className="mt-2 md:mt-3 text-xs text-blue-600 space-y-1">
                <div>Design: {designQuadrantHobbits.length}個</div>
                <div>Action: {actionQuadrantHobbits.length}個</div>
              </div>
            </div>

            {/* Completed Hobbits */}
            <div className="p-4 md:p-6 bg-gradient-to-br from-green-50 to-green-50/50 rounded-2xl border border-green-200/30">
              <div className="text-xs md:text-sm text-green-700 tracking-wide mb-2">
                完了したHobbit
              </div>
              <div className="text-2xl md:text-3xl text-green-900">{completedHobbits.length}</div>
              <div className="mt-2 md:mt-3 text-xs text-green-600">
                <div>
                  達成率:{' '}
                  {hobbits.length > 0
                    ? Math.round((completedHobbits.length / hobbits.length) * 100)
                    : 0}
                  %
                </div>
              </div>
            </div>

            {/* Total Novels */}
            <div className="p-4 md:p-6 bg-gradient-to-br from-yellow-50 to-yellow-50/50 rounded-2xl border border-yellow-200/30">
              <div className="text-xs md:text-sm text-yellow-700 tracking-wide mb-2 italic">
                Novel記録数
              </div>
              <div className="text-2xl md:text-3xl text-yellow-900">{novels.length}</div>
              <div className="mt-2 md:mt-3 text-xs text-yellow-600">
                <div>成長の記録</div>
              </div>
            </div>

            {/* Design Hobbits */}
            <div className="p-4 md:p-6 bg-gradient-to-br from-pink-50 to-pink-50/50 rounded-2xl border border-pink-200/30">
              <div className="text-xs md:text-sm text-pink-700 tracking-wide mb-2">Design数</div>
              <div className="text-2xl md:text-3xl text-pink-900">
                {hobbits.filter((h) => h.hasDesign).length}
              </div>
              <div className="mt-2 md:mt-3 text-xs text-pink-600">
                <div>詳細設計済み</div>
              </div>
            </div>
          </div>

          {/* Delete Project Button */}
          <div className="absolute top-4 right-4">
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <Trash2 className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          {/* Delete Confirmation Modal */}
          {showDeleteConfirm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl max-w-md w-full">
                <h3 className="text-xl text-gray-900 tracking-wide mb-4">
                  プロジェクトを削除しますか？
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                  この操作は取り消せません。プロジェクトに紐づくすべてのHobbit、Design、Novelも削除されます。
                </p>
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl transition-colors tracking-wide"
                  >
                    キャンセル
                  </button>
                  <button
                    onClick={() => {
                      onDeleteProject(project.id);
                      setShowDeleteConfirm(false);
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
      </div>
    </div>
  );
}
