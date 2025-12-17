import React, { useState } from "react";
import { Folder, Calendar, Edit2, TrendingUp, Trash2 } from "lucide-react";
import type { Project, Hobbit, Novel } from "../../../types";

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
  const [editedGoal, setEditedGoal] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!project) {
    return (
      <div className="flex h-full items-center justify-center p-10">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-purple-100 to-pink-50">
            <Folder className="h-10 w-10 text-purple-400" />
          </div>
          <h3 className="mb-2 tracking-wide text-gray-400">
            プロジェクトが選択されていません
          </h3>
          <p className="text-sm text-gray-400">
            サイドバーからプロジェクトを選択してください
          </p>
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
    setEditedGoal("");
  };

  // 統計情報の計算
  const activeHobbits = hobbits.filter(
    (h) => h.status === "active" || h.status === "released"
  );
  const completedHobbits = hobbits.filter((h) => h.status === "completed");
  const designQuadrantHobbits = activeHobbits.filter(
    (h) => h.quadrant === "design"
  );
  const actionQuadrantHobbits = activeHobbits.filter(
    (h) => h.quadrant === "action"
  );

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="h-full overflow-y-auto p-4 md:p-10">
      <div className="mx-auto max-w-4xl">
        {/* Main Container */}
        <div className="relative rounded-3xl border border-white/60 bg-white/90 p-6 shadow-xl backdrop-blur-sm md:p-12">
          {/* Header */}
          <div className="mb-12">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 shadow-md">
                <Folder className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h2 className="tracking-wide text-gray-900">{project.name}</h2>
                <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <span>作成日: {formatDate(project.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Goal Section */}
          <div className="mb-12">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 tracking-wide text-gray-800">
                <TrendingUp className="h-5 w-5 text-pink-500" />
                プロジェクトの目標
              </h3>
              {!isEditingGoal && (
                <button
                  onClick={handleStartEdit}
                  className="rounded-xl p-2 transition-colors hover:bg-gray-100"
                >
                  <Edit2 className="h-4 w-4 text-gray-500" />
                </button>
              )}
            </div>

            {isEditingGoal ? (
              <div className="space-y-4">
                <textarea
                  value={editedGoal}
                  onChange={(e) => setEditedGoal(e.target.value)}
                  className="w-full resize-none rounded-2xl border border-purple-200/50 bg-white px-6 py-4 leading-relaxed tracking-wide shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300/50"
                  rows={4}
                  placeholder="プロジェクトの目標を入力してください"
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleSaveGoal}
                    className="rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2.5 tracking-wide text-white shadow-md transition-all duration-200 hover:shadow-lg"
                  >
                    保存
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="rounded-xl bg-gray-100 px-6 py-2.5 tracking-wide text-gray-700 transition-colors hover:bg-gray-200"
                  >
                    キャンセル
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-purple-200/30 bg-gradient-to-br from-purple-50 to-pink-50/50 px-8 py-6">
                <p className="whitespace-pre-wrap leading-relaxed tracking-wide text-gray-700">
                  {project.do || "目標が設定されていません"}
                </p>
              </div>
            )}
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {/* Active Hobbits */}
            <div className="rounded-2xl border border-blue-200/30 bg-gradient-to-br from-blue-50 to-blue-50/50 p-4 md:p-6">
              <div className="mb-2 text-xs tracking-wide text-blue-700 md:text-sm">
                進行中のHobbit
              </div>
              <div className="text-2xl text-blue-900 md:text-3xl">
                {activeHobbits.length}
              </div>
              <div className="mt-2 space-y-1 text-xs text-blue-600 md:mt-3">
                <div>Design: {designQuadrantHobbits.length}個</div>
                <div>Action: {actionQuadrantHobbits.length}個</div>
              </div>
            </div>

            {/* Completed Hobbits */}
            <div className="rounded-2xl border border-green-200/30 bg-gradient-to-br from-green-50 to-green-50/50 p-4 md:p-6">
              <div className="mb-2 text-xs tracking-wide text-green-700 md:text-sm">
                完了したHobbit
              </div>
              <div className="text-2xl text-green-900 md:text-3xl">
                {completedHobbits.length}
              </div>
              <div className="mt-2 text-xs text-green-600 md:mt-3">
                <div>
                  達成率:{" "}
                  {hobbits.length > 0
                    ? Math.round(
                        (completedHobbits.length / hobbits.length) * 100
                      )
                    : 0}
                  %
                </div>
              </div>
            </div>

            {/* Total Novels */}
            <div className="rounded-2xl border border-yellow-200/30 bg-gradient-to-br from-yellow-50 to-yellow-50/50 p-4 md:p-6">
              <div className="mb-2 text-xs italic tracking-wide text-yellow-700 md:text-sm">
                Novel記録数
              </div>
              <div className="text-2xl text-yellow-900 md:text-3xl">
                {novels.length}
              </div>
              <div className="mt-2 text-xs text-yellow-600 md:mt-3">
                <div>成長の記録</div>
              </div>
            </div>

            {/* Design Hobbits */}
            <div className="rounded-2xl border border-pink-200/30 bg-gradient-to-br from-pink-50 to-pink-50/50 p-4 md:p-6">
              <div className="mb-2 text-xs tracking-wide text-pink-700 md:text-sm">
                Design数
              </div>
              <div className="text-2xl text-pink-900 md:text-3xl">
                {hobbits.filter((h) => h.hasDesign).length}
              </div>
              <div className="mt-2 text-xs text-pink-600 md:mt-3">
                <div>詳細設計済み</div>
              </div>
            </div>
          </div>

          {/* Delete Project Button */}
          <div className="absolute right-4 top-4">
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="rounded-xl p-2 transition-colors hover:bg-gray-100"
            >
              <Trash2 className="h-4 w-4 text-gray-500" />
            </button>
          </div>

          {/* Delete Confirmation Modal */}
          {showDeleteConfirm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
              <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl md:p-8">
                <h3 className="mb-4 text-xl tracking-wide text-gray-900">
                  プロジェクトを削除しますか？
                </h3>
                <p className="mb-6 text-sm text-gray-600">
                  この操作は取り消せません。プロジェクトに紐づくすべてのHobbit、Design、Novelも削除されます。
                </p>
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="rounded-xl bg-gray-200 px-6 py-2.5 tracking-wide text-gray-700 transition-colors hover:bg-gray-300"
                  >
                    キャンセル
                  </button>
                  <button
                    onClick={() => {
                      onDeleteProject(project.id);
                      setShowDeleteConfirm(false);
                    }}
                    className="rounded-xl bg-gradient-to-r from-red-500 to-red-600 px-6 py-2.5 tracking-wide text-white transition-all hover:from-red-600 hover:to-red-700"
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
