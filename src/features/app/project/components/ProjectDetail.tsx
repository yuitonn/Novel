import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import type { Hobbit, Novel, Project } from "@/types";
import { Calendar, Edit2, Folder, Trash2, TrendingUp } from "lucide-react";
import { useState } from "react";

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
  const designAreaHobbits = activeHobbits.filter((h) => h.area === "design");
  const actionAreaHobbits = activeHobbits.filter((h) => h.area === "action");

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
        <div className="relative rounded-3xl border border-gray-200 bg-white p-6 shadow-xl md:p-12 dark:border-[#3d3358] dark:bg-[#252035]">
          {/* Header */}
          <div className="mb-12">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 shadow-md dark:from-blue-900/50 dark:to-blue-800/30">
                <Folder className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-foreground tracking-wide">
                  {project.name}
                </h2>
                <div className="text-muted-foreground mt-1 flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4" />
                  <span>作成日: {formatDate(project.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Goal Section */}
          <div className="mb-12">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-foreground flex items-center gap-2 tracking-wide">
                <TrendingUp className="h-5 w-5 text-pink-500" />
                プロジェクトの目標
              </h3>
              {!isEditingGoal && (
                <button
                  onClick={handleStartEdit}
                  className="hover:bg-accent rounded-xl p-2 transition-colors"
                >
                  <Edit2 className="text-muted-foreground h-4 w-4" />
                </button>
              )}
            </div>

            {isEditingGoal ? (
              <div className="space-y-4">
                <textarea
                  value={editedGoal}
                  onChange={(e) => setEditedGoal(e.target.value)}
                  className="border-border bg-input-background text-foreground w-full resize-none rounded-2xl border px-6 py-4 leading-relaxed tracking-wide shadow-sm focus:ring-2 focus:ring-purple-300/50 focus:outline-none"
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
                    className="bg-muted text-muted-foreground hover:bg-accent rounded-xl px-6 py-2.5 tracking-wide transition-colors"
                  >
                    キャンセル
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-purple-200/30 bg-gradient-to-br from-purple-50 to-pink-50/50 px-8 py-6 dark:border-purple-500/20 dark:from-purple-900/30 dark:to-pink-900/20">
                <p className="leading-relaxed tracking-wide whitespace-pre-wrap text-gray-800 dark:text-gray-200">
                  {project.do || "目標が設定されていません"}
                </p>
              </div>
            )}
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {/* Active Hobbits */}
            <div className="rounded-2xl border border-blue-200/30 bg-gradient-to-br from-blue-50 to-blue-50/50 p-4 md:p-6 dark:border-blue-500/20 dark:from-blue-900/30 dark:to-blue-900/20">
              <div className="mb-2 text-xs tracking-wide text-blue-700 md:text-sm dark:text-blue-300">
                進行中のHobbit
              </div>
              <div className="text-2xl text-blue-900 md:text-3xl dark:text-blue-100">
                {activeHobbits.length}
              </div>
              <div className="mt-2 space-y-1 text-xs text-blue-600 md:mt-3 dark:text-blue-400">
                <div>Design: {designAreaHobbits.length}個</div>
                <div>Action: {actionAreaHobbits.length}個</div>
              </div>
            </div>

            {/* Completed Hobbits */}
            <div className="rounded-2xl border border-green-200/30 bg-gradient-to-br from-green-50 to-green-50/50 p-4 md:p-6 dark:border-green-500/20 dark:from-green-900/30 dark:to-green-900/20">
              <div className="mb-2 text-xs tracking-wide text-green-700 md:text-sm dark:text-green-300">
                完了したHobbit
              </div>
              <div className="text-2xl text-green-900 md:text-3xl dark:text-green-100">
                {completedHobbits.length}
              </div>
              <div className="mt-2 text-xs text-green-600 md:mt-3 dark:text-green-400">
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
            <div className="rounded-2xl border border-yellow-200/30 bg-gradient-to-br from-yellow-50 to-yellow-50/50 p-4 md:p-6 dark:border-yellow-500/20 dark:from-yellow-900/30 dark:to-yellow-900/20">
              <div className="mb-2 text-xs tracking-wide text-yellow-700 italic md:text-sm dark:text-yellow-300">
                Novel記録数
              </div>
              <div className="text-2xl text-yellow-900 md:text-3xl dark:text-yellow-100">
                {novels.length}
              </div>
              <div className="mt-2 text-xs text-yellow-600 md:mt-3 dark:text-yellow-400">
                <div>成長の記録</div>
              </div>
            </div>

            {/* Design Hobbits */}
            <div className="rounded-2xl border border-pink-200/30 bg-gradient-to-br from-pink-50 to-pink-50/50 p-4 md:p-6 dark:border-pink-500/20 dark:from-pink-900/30 dark:to-pink-900/20">
              <div className="mb-2 text-xs tracking-wide text-pink-700 md:text-sm dark:text-pink-300">
                Design数
              </div>
              <div className="text-2xl text-pink-900 md:text-3xl dark:text-pink-100">
                {hobbits.filter((h) => h.hasDesign).length}
              </div>
              <div className="mt-2 text-xs text-pink-600 md:mt-3 dark:text-pink-400">
                <div>詳細設計済み</div>
              </div>
            </div>
          </div>

          {/* Delete Project Button */}
          <div className="absolute top-4 right-4">
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="hover:bg-accent rounded-xl p-2 transition-colors"
            >
              <Trash2 className="text-muted-foreground h-4 w-4" />
            </button>
          </div>

          {/* Delete Confirmation Modal */}
          {showDeleteConfirm && (
            <DeleteConfirmModal
              title={project.name}
              message="プロジェクトに紐づくすべてのHobbit、Design、Novelも削除されます。"
              onConfirm={() => {
                onDeleteProject(project.id);
                setShowDeleteConfirm(false);
              }}
              onCancel={() => setShowDeleteConfirm(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
