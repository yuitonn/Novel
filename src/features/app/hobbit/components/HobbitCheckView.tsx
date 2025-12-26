import { ModalContainer, ModalOverlay } from "@/components/Modal";
import { NovelLabelModal } from "@/features/app/novel";
import type { Hobbit, HobbitCheckItem, Novel } from "@/types";
import { CheckCircle2, Circle, Plus, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";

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
  const [isNovelModalOpen, setIsNovelModalOpen] = useState(false);
  const [isActionSelectModalOpen, setIsActionSelectModalOpen] = useState(false);
  const [newItemTitle, setNewItemTitle] = useState("");

  const getQuadrantConfig = () => {
    switch (hobbit.quadrant) {
      case "leave_action":
        return {
          gradient: "from-yellow-50 to-yellow-100/50",
          border: "border-yellow-200/50",
          text: "text-yellow-900",
          subtext: "text-yellow-700",
          badge: "text-yellow-700 border-yellow-200",
          button: "from-yellow-500 to-yellow-400",
          label: "Leave or Action",
          title: "Leave or Action（リリース/削除）",
          description: "リリース作業を進めるか、削除するか選択しましょう",
          completeButton:
            hobbit.status === "released" ? "完全完了" : "リリース完了",
          showNovel: hobbit.status === "released",
        };
      case "hold_delete":
        return {
          gradient: "from-purple-50 to-purple-100/50",
          border: "border-purple-200/50",
          text: "text-purple-900",
          subtext: "text-purple-700",
          badge: "text-purple-700 border-purple-200",
          button: "from-purple-500 to-purple-400",
          label: "Hold or delete",
          title: "Hold or delete（削除）",
          description: "タスクを整理しましょう",
          completeButton: "完了する",
          showNovel: false,
        };
      default:
        return null;
    }
  };

  const config = getQuadrantConfig();
  if (!config) return null;

  const checkItems = hobbit.checkItems || [];
  const completedCount = checkItems.filter((item) => item.completed).length;
  const totalCount = checkItems.length;
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  const handleToggleItem = (itemId: string) => {
    const updatedItems = checkItems.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    onUpdateHobbit({ checkItems: updatedItems });
  };

  const handleAddItem = () => {
    if (!newItemTitle.trim()) return;

    const newItem: HobbitCheckItem = {
      id: Date.now().toString(),
      title: newItemTitle.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    onUpdateHobbit({ checkItems: [...checkItems, newItem] });
    setNewItemTitle("");
  };

  const handleDeleteItem = (itemId: string) => {
    onUpdateHobbit({
      checkItems: checkItems.filter((item) => item.id !== itemId),
    });
  };

  const handleComplete = () => {
    if (!allCompleted && totalCount > 0) {
      alert("全てのタスクを完了してください");
      return;
    }

    // Leave or Actionの場合は選択モーダル表示
    if (hobbit.quadrant === "leave_action") {
      if (hobbit.status === "active") {
        // 第1段階: リリースか削除か選択
        setIsActionSelectModalOpen(true);
      } else if (hobbit.status === "released") {
        // 第2段階: 完全完了 → Novel表示
        setIsNovelModalOpen(true);
      }
    } else {
      // Hold or delete → Novel不要で直接完了
      onUpdateHobbit({ status: "completed" });
    }
  };

  const handleActionSelect = (action: "release" | "delete") => {
    setIsActionSelectModalOpen(false);
    if (action === "release") {
      onUpdateHobbit({ status: "released" });
    } else {
      // 削除の場合は直接完了
      onUpdateHobbit({ status: "completed" });
    }
  };

  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdateHobbit({ status: "completed" });
  };

  return (
    <div className="mx-auto max-w-4xl p-8">
      <div className="mb-8">
        <div
          className={`bg-gradient-to-r ${config.gradient} border backdrop-blur-sm ${config.border} mb-8 rounded-3xl p-8 shadow-md`}
        >
          <div className="mb-3 flex items-start justify-between">
            <h2 className={config.text}>{hobbit.title}</h2>
            <div
              className={`rounded-full bg-white/80 px-4 py-2 text-sm tracking-wide shadow-sm ${config.badge} border`}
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

        <div className="mb-6">
          <h3 className="mb-1 text-gray-900">{config.title}</h3>
          <p className="tracking-wide text-gray-600">{config.description}</p>
          {totalCount > 0 && (
            <div className="mt-4 flex items-center gap-4 text-sm">
              <span className="text-gray-700">
                進捗: {completedCount} / {totalCount}
              </span>
              <div className="h-2.5 max-w-xs flex-1 overflow-hidden rounded-full bg-gray-200/50 shadow-inner">
                <div
                  className={`h-2.5 rounded-full bg-gradient-to-r transition-all duration-500 ${config.button}`}
                  style={{
                    width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
                  }}
                />
              </div>
              <span className="text-gray-700">
                {totalCount > 0
                  ? Math.round((completedCount / totalCount) * 100)
                  : 0}
                %
              </span>
            </div>
          )}
        </div>
      </div>

      {/* チェックリスト */}
      <div className="mb-6 rounded-3xl border-2 border-gray-200/50 bg-white/95 p-8 shadow-md backdrop-blur-sm">
        <h4 className="mb-6 tracking-wide text-gray-900">タスク</h4>

        <div className="mb-6 space-y-3">
          {checkItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-2xl p-4 shadow-sm transition-all duration-300 hover:bg-gray-100/60"
            >
              <button
                onClick={() => handleToggleItem(item.id)}
                className="flex flex-1 items-center gap-3"
              >
                {item.completed ? (
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
                ) : (
                  <Circle className="h-5 w-5 flex-shrink-0 text-gray-400" />
                )}
                <span
                  className={`tracking-wide ${item.completed ? "text-gray-500 line-through" : "text-gray-900"}`}
                >
                  {item.title}
                </span>
              </button>
              <button
                onClick={() => handleDeleteItem(item.id)}
                className="rounded-xl p-2 text-red-600 transition-all duration-300 hover:bg-red-100/80"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}

          {checkItems.length === 0 && (
            <div className="py-10 text-center tracking-wide text-gray-500">
              タスクを追加してください
            </div>
          )}
        </div>

        {/* 新規追加フォーム */}
        <div className="flex gap-3">
          <input
            type="text"
            value={newItemTitle}
            onChange={(e) => setNewItemTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddItem();
              }
            }}
            placeholder="新しいタスクを入力..."
            className="flex-1 rounded-xl border-2 border-gray-300 px-4 py-3 tracking-wide focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAddItem}
            disabled={!newItemTitle.trim()}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 transition-all duration-300 ${
              newItemTitle.trim()
                ? `bg-gradient-to-r ${config.button} text-white hover:scale-105 hover:shadow-lg`
                : "cursor-not-allowed bg-gray-300 text-gray-500"
            }`}
          >
            <Plus className="h-5 w-5" />
            <span className="tracking-wide">追加</span>
          </button>
        </div>
      </div>

      {/* 完了ボタン */}
      {(allCompleted || (totalCount === 0 && hobbit.status === "released")) && (
        <div className="rounded-3xl border border-green-200/50 bg-gradient-to-r from-green-50 to-emerald-50 p-8 text-center shadow-md">
          <div className="mb-4 flex items-center justify-center gap-3 text-green-700">
            <Sparkles className="h-7 w-7" />
            <h3>
              {totalCount === 0
                ? "タスクを追加するか、完了してください"
                : "すべてのタスクが完了しました!"}
            </h3>
          </div>
          <p className="mb-6 tracking-wide text-green-600">
            {hobbit.status === "released"
              ? "素晴らしい！完全完了して振り返りを記録しましょう。"
              : totalCount === 0
                ? "タスクがなくても完了できます。"
                : "素晴らしい！完了して次のステップに進みましょう。"}
          </p>
          <button
            onClick={handleComplete}
            className={`bg-gradient-to-r px-8 py-4 ${config.button} rounded-2xl tracking-wide text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl`}
          >
            {config.completeButton}
          </button>
        </div>
      )}

      {isNovelModalOpen && (
        <NovelLabelModal
          designId={hobbitId}
          hobbitId={hobbitId}
          onCreateNovel={handleNovelComplete}
          onClose={() => {
            onUpdateHobbit({ status: "completed" });
            setIsNovelModalOpen(false);
          }}
        />
      )}

      {isActionSelectModalOpen && (
        <ModalOverlay onClose={() => setIsActionSelectModalOpen(false)}>
          <ModalContainer size="sm" className="p-8">
            <h3 className="mb-4 text-center text-gray-900">
              このタスクをどうしますか？
            </h3>
            <p className="mb-8 text-center text-gray-600">
              リリースするか、削除するか選択してください
            </p>

            <div className="space-y-4">
              <button
                onClick={() => handleActionSelect("release")}
                className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-4 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                リリース完了
              </button>

              <button
                onClick={() => handleActionSelect("delete")}
                className="w-full rounded-2xl bg-gradient-to-r from-red-500 to-red-400 px-6 py-4 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                削除する
              </button>

              <button
                onClick={() => setIsActionSelectModalOpen(false)}
                className="w-full rounded-2xl bg-gray-200 px-6 py-4 text-gray-700 transition-all duration-300 hover:bg-gray-300"
              >
                キャンセル
              </button>
            </div>
          </ModalContainer>
        </ModalOverlay>
      )}
    </div>
  );
}
