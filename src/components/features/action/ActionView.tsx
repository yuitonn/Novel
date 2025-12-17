import React, { useState } from "react";
import { CheckCircle2, Circle, Sparkles } from "lucide-react";
import { NovelLabelModal } from "../novel/NovelLabelModal";
import type { Design, Hobbit, Novel } from "../../../types";

interface ActionViewProps {
  hobbitId: string;
  hobbit: Hobbit;
  designs: Design[];
  onUpdateDesign: (id: string, updates: Partial<Design>) => void;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
  onCreateNovel: (novel: Novel) => void;
}

export function ActionView({
  hobbitId,
  hobbit,
  designs,
  onUpdateDesign,
  onUpdateHobbit,
  onCreateNovel,
}: ActionViewProps) {
  const [isNovelModalOpen, setIsNovelModalOpen] = useState(false);
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);

  const getQuadrantConfig = () => {
    switch (hobbit.quadrant) {
      case "action":
        return {
          gradient: "from-blue-50 to-blue-100/50",
          border: "border-blue-200/50",
          text: "text-blue-900",
          subtext: "text-blue-700",
          badge: "text-blue-700 border-blue-200",
          button: "from-blue-500 to-blue-400",
          label: "Action",
          title: "Action（実行）",
          description: "タスクを実行していきましょう",
          completeButton: "完了する",
          showNovel: true,
        };
      case "leave_action":
        return {
          gradient: "from-yellow-50 to-yellow-100/50",
          border: "border-yellow-200/50",
          text: "text-yellow-900",
          subtext: "text-yellow-700",
          badge: "text-yellow-700 border-yellow-200",
          button: "from-yellow-500 to-yellow-400",
          label: "Leave or Action",
          title: "Leave or Action（リリース）",
          description: "リリース作業を進めましょう",
          completeButton:
            hobbit.status === "released" ? "完全完了" : "リリース完了",
          showNovel: hobbit.status === "released", // 2段階目のみNovel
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

  const handleToggleItem = (designId: string, itemId: string) => {
    const design = designs.find((d) => d.id === designId);
    if (!design) return;

    const updatedItems = design.items.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );

    onUpdateDesign(designId, { items: updatedItems });
  };

  const handleComplete = () => {
    const allCompleted = designs.every(
      (d) => d.items.length > 0 && d.items.every((item) => item.completed)
    );

    if (!allCompleted) {
      alert("全てのタスクを完了してください");
      return;
    }

    // Leave or Actionの場合は2段階
    if (hobbit.quadrant === "leave_action") {
      if (hobbit.status === "active") {
        // 第1段階: リリース完了
        onUpdateHobbit({ status: "released" });
        alert("リリース完了しました！次は完全完了を目指しましょう。");
      } else if (hobbit.status === "released") {
        // 第2段階: 完全完了 → Novel表示
        if (designs.length > 0) {
          setSelectedDesignId(designs[0].id);
          setIsNovelModalOpen(true);
        }
      }
    } else {
      // ActionまたはHold or delete
      if (config.showNovel && designs.length > 0) {
        setSelectedDesignId(designs[0].id);
        setIsNovelModalOpen(true);
      } else {
        // Novel不要の場合は直接完了
        onUpdateHobbit({ status: "completed" });
      }
    }
  };

  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdateHobbit({ status: "completed" });
  };

  const allCompleted = designs.every(
    (d) => d.items.length > 0 && d.items.every((item) => item.completed)
  );

  const completedCount = designs.reduce(
    (sum, d) => sum + d.items.filter((item) => item.completed).length,
    0
  );
  const totalCount = designs.reduce((sum, d) => sum + d.items.length, 0);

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
        </div>
      </div>

      <div className="space-y-6">
        {designs.map((design) => {
          const designCompleted = design.items.every((item) => item.completed);
          return (
            <div
              key={design.id}
              className={`rounded-3xl border-2 bg-white/95 p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-xl ${
                designCompleted
                  ? "border-green-300/50 bg-gradient-to-br from-green-50 to-emerald-50/50"
                  : "border-gray-200/50"
              }`}
            >
              <h4
                className={`mb-4 tracking-wide ${designCompleted ? "text-green-900" : "text-gray-900"}`}
              >
                {design.title}
              </h4>
              {design.description && (
                <p
                  className={`mb-4 text-sm tracking-wide ${designCompleted ? "text-green-700" : "text-gray-600"}`}
                >
                  {design.description}
                </p>
              )}
              <div className="space-y-3">
                {design.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleToggleItem(design.id, item.id)}
                    className="flex w-full items-start gap-4 rounded-2xl p-4 text-left shadow-sm transition-all duration-300 hover:bg-gray-100/60 hover:shadow-md"
                  >
                    {item.completed ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-400" />
                    )}
                    <span
                      className={`flex-1 tracking-wide ${item.completed ? "text-gray-500 line-through" : "text-gray-900"}`}
                    >
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {allCompleted && (
        <div
          className={`mt-8 rounded-3xl border border-green-200/50 bg-gradient-to-r from-green-50 to-emerald-50 p-8 text-center shadow-md`}
        >
          <div className="mb-4 flex items-center justify-center gap-3 text-green-700">
            <Sparkles className="h-7 w-7" />
            <h3>すべてのタスクが完了しました!</h3>
          </div>
          <p className="mb-6 tracking-wide text-green-600">
            {hobbit.status === "released"
              ? "素晴らしい！完全完了して振り返りを記録しましょう。"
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

      {isNovelModalOpen && selectedDesignId && (
        <NovelLabelModal
          designId={selectedDesignId}
          hobbitId={hobbitId}
          onCreateNovel={handleNovelComplete}
          onClose={() => {
            // Novel記録せずに完了
            onUpdateHobbit({ status: "completed" });
            setIsNovelModalOpen(false);
            setSelectedDesignId(null);
          }}
        />
      )}
    </div>
  );
}
