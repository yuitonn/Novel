import { ModalContainer, ModalOverlay } from "@/components/Modal";
import { getActionAreaConfig } from "@/features/app/action/domain";
import { NovelLabelModal } from "@/features/app/novel";
import type { Hobbit, Novel } from "@/types";
import { CheckCircle2, Circle, Plus, Sparkles, Trash2 } from "lucide-react";
import { useCheckList } from "../hooks/useCheckList";

interface HobbitCheckViewProps {
  hobbitId: string;
  hobbit: Hobbit;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
  onCreateNovel: (novel: Novel) => void;
}

export function HobbitCheckView({
  hobbitId,
  hobbit,
  onUpdateHobbit,
  onCreateNovel,
}: HobbitCheckViewProps) {
  const {
    checkItems,
    completedCount,
    totalCount,
    allCompleted,
    newItemTitle,
    isNovelModalOpen,
    isActionSelectModalOpen,
    setNewItemTitle,
    handleToggleItem,
    handleAddItem,
    handleDeleteItem,
    handleComplete,
    handleActionSelect,
    handleNovelComplete,
    closeNovelModal,
    closeActionSelectModal,
  } = useCheckList({ hobbit, onUpdateHobbit, onCreateNovel });

  const config = getActionAreaConfig(hobbit.area, hobbit.status);
  if (!config) return null;

  return (
    <div className="mx-auto max-w-4xl p-8">
      <div className="mb-8">
        <HobbitHeader hobbit={hobbit} config={config} />
        <ProgressSection
          config={config}
          completedCount={completedCount}
          totalCount={totalCount}
        />
      </div>

      <CheckListSection
        checkItems={checkItems}
        newItemTitle={newItemTitle}
        config={config}
        onToggleItem={handleToggleItem}
        onDeleteItem={handleDeleteItem}
        onAddItem={handleAddItem}
        onNewItemTitleChange={setNewItemTitle}
      />

      {(allCompleted || (totalCount === 0 && hobbit.status === "released")) && (
        <CompletionSection
          config={config}
          totalCount={totalCount}
          status={hobbit.status}
          onComplete={handleComplete}
        />
      )}

      {isNovelModalOpen && (
        <NovelLabelModal
          designId={hobbitId}
          hobbitId={hobbitId}
          onCreateNovel={handleNovelComplete}
          onClose={closeNovelModal}
        />
      )}

      {isActionSelectModalOpen && (
        <ActionSelectModal
          onSelect={handleActionSelect}
          onClose={closeActionSelectModal}
        />
      )}
    </div>
  );
}

// ============================================
// Sub Components
// ============================================

interface HobbitHeaderProps {
  hobbit: Hobbit;
  config: ReturnType<typeof getActionAreaConfig>;
}

function HobbitHeader({ hobbit, config }: HobbitHeaderProps) {
  if (!config) return null;

  return (
    <div
      className={`bg-gradient-to-r ${config.gradient} border backdrop-blur-sm ${config.border} mb-8 rounded-3xl p-8 shadow-md`}
    >
      <div className="mb-3 flex items-start justify-between">
        <h2 className={config.text}>{hobbit.title}</h2>
        <div
          className={`rounded-full px-4 py-2 text-sm tracking-wide shadow-sm ${config.badge} border bg-white/80`}
        >
          {config.label}
          {hobbit.status === "released" && " (リリース済)"}
        </div>
      </div>
      {hobbit.description && (
        <p className={`${config.subtext} leading-relaxed tracking-wide`}>
          {hobbit.description}
        </p>
      )}
    </div>
  );
}

interface ProgressSectionProps {
  config: ReturnType<typeof getActionAreaConfig>;
  completedCount: number;
  totalCount: number;
}

function ProgressSection({
  config,
  completedCount,
  totalCount,
}: ProgressSectionProps) {
  if (!config) return null;

  return (
    <div className="mb-6">
      <h3 className={`mb-1 ${config.text}`}>{config.title}</h3>
      <p className={`tracking-wide ${config.subtext}`}>{config.description}</p>
      {totalCount > 0 && (
        <div className="mt-4 flex items-center gap-4 text-sm">
          <span className={config.subtext}>
            進捗: {completedCount} / {totalCount}
          </span>
          <div className="h-2.5 max-w-xs flex-1 overflow-hidden rounded-full bg-gray-200/50 shadow-inner dark:bg-[#3a3055]">
            <div
              className={`h-2.5 rounded-full bg-gradient-to-r transition-all duration-500 ${config.button}`}
              style={{
                width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
              }}
            />
          </div>
          <span className={config.subtext}>
            {totalCount > 0
              ? Math.round((completedCount / totalCount) * 100)
              : 0}
            %
          </span>
        </div>
      )}
    </div>
  );
}

interface CheckListSectionProps {
  checkItems: Hobbit["checkItems"];
  newItemTitle: string;
  config: ReturnType<typeof getActionAreaConfig>;
  onToggleItem: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onAddItem: () => void;
  onNewItemTitleChange: (title: string) => void;
}

function CheckListSection({
  checkItems = [],
  newItemTitle,
  config,
  onToggleItem,
  onDeleteItem,
  onAddItem,
  onNewItemTitleChange,
}: CheckListSectionProps) {
  if (!config) return null;

  return (
    <div className="mb-6 rounded-3xl border-2 border-gray-200/50 bg-white/95 p-8 shadow-md backdrop-blur-sm dark:border-[#3d3358] dark:bg-[#252035]">
      <h4 className="mb-6 tracking-wide text-gray-900 dark:text-gray-100">
        タスク
      </h4>

      <div className="mb-6 space-y-3">
        {checkItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 rounded-2xl bg-gray-50/50 p-4 shadow-sm transition-all duration-300 hover:bg-gray-100/60 dark:bg-[#3a3055]/50 dark:hover:bg-[#3a3055]"
          >
            <button
              onClick={() => onToggleItem(item.id)}
              className="flex flex-1 items-center gap-3"
            >
              {item.completed ? (
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600 dark:text-green-400" />
              ) : (
                <Circle className="h-5 w-5 flex-shrink-0 text-gray-400" />
              )}
              <span
                className={`tracking-wide ${item.completed ? "text-gray-500 line-through dark:text-gray-500" : "text-gray-900 dark:text-gray-100"}`}
              >
                {item.title}
              </span>
            </button>
            <button
              onClick={() => onDeleteItem(item.id)}
              className="rounded-xl p-2 text-red-600 transition-all duration-300 hover:bg-red-100/80 dark:text-red-400 dark:hover:bg-red-900/30"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}

        {checkItems.length === 0 && (
          <div className="py-10 text-center tracking-wide text-gray-500 dark:text-gray-400">
            タスクを追加してください
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          value={newItemTitle}
          onChange={(e) => onNewItemTitleChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onAddItem();
            }
          }}
          placeholder="新しいタスクを入力..."
          className="flex-1 rounded-xl border-2 border-gray-300 px-4 py-3 tracking-wide focus:ring-2 focus:ring-blue-500 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100 dark:placeholder-gray-500"
        />
        <button
          onClick={onAddItem}
          disabled={!newItemTitle.trim()}
          className={`flex items-center gap-2 rounded-xl px-5 py-3 transition-all duration-300 ${
            newItemTitle.trim()
              ? `bg-gradient-to-r ${config.button} text-white hover:scale-105 hover:shadow-lg`
              : "cursor-not-allowed bg-gray-300 text-gray-500 dark:bg-[#3d3358] dark:text-gray-500"
          }`}
        >
          <Plus className="h-5 w-5" />
          <span className="tracking-wide">追加</span>
        </button>
      </div>
    </div>
  );
}

interface CompletionSectionProps {
  config: ReturnType<typeof getActionAreaConfig>;
  totalCount: number;
  status: Hobbit["status"];
  onComplete: () => void;
}

function CompletionSection({
  config,
  totalCount,
  status,
  onComplete,
}: CompletionSectionProps) {
  if (!config) return null;

  return (
    <div className="rounded-3xl border border-green-200/50 bg-gradient-to-r from-green-50 to-emerald-50 p-8 text-center shadow-md dark:border-green-500/20 dark:from-green-900/30 dark:to-emerald-900/20">
      <div className="mb-4 flex items-center justify-center gap-3 text-green-700 dark:text-green-400">
        <Sparkles className="h-7 w-7" />
        <h3>
          {totalCount === 0
            ? "タスクを追加するか、完了してください"
            : "すべてのタスクが完了しました!"}
        </h3>
      </div>
      <p className="mb-6 tracking-wide text-green-600 dark:text-green-400">
        {status === "released"
          ? "素晴らしい！完全完了して振り返りを記録しましょう。"
          : totalCount === 0
            ? "タスクがなくても完了できます。"
            : "素晴らしい！完了して次のステップに進みましょう。"}
      </p>
      <button
        onClick={onComplete}
        className={`bg-gradient-to-r px-8 py-4 ${config.button} rounded-2xl tracking-wide text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl`}
      >
        {config.completeButton}
      </button>
    </div>
  );
}

interface ActionSelectModalProps {
  onSelect: (action: "release" | "delete") => void;
  onClose: () => void;
}

function ActionSelectModal({ onSelect, onClose }: ActionSelectModalProps) {
  return (
    <ModalOverlay onClose={onClose}>
      <ModalContainer size="sm" className="p-8">
        <h3 className="mb-4 text-center text-gray-900 dark:text-gray-100">
          このタスクをどうしますか？
        </h3>
        <p className="mb-8 text-center text-gray-600 dark:text-gray-400">
          リリースするか、削除するか選択してください
        </p>

        <div className="space-y-4">
          <button
            onClick={() => onSelect("release")}
            className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-4 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            リリース完了
          </button>

          <button
            onClick={() => onSelect("delete")}
            className="w-full rounded-2xl bg-gradient-to-r from-red-500 to-red-400 px-6 py-4 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            削除する
          </button>

          <button
            onClick={onClose}
            className="w-full rounded-2xl bg-gray-200 px-6 py-4 text-gray-700 transition-all duration-300 hover:bg-gray-300 dark:bg-[#3a3055] dark:text-gray-100 dark:hover:bg-[#4a4068]"
          >
            キャンセル
          </button>
        </div>
      </ModalContainer>
    </ModalOverlay>
  );
}
