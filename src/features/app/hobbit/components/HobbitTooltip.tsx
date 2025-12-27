import type { Hobbit } from "@/types";
import { Eye, Sparkles, Trash2 } from "lucide-react";
import { createPortal } from "react-dom";
import type { TooltipPosition } from "../hooks/useTooltip";

interface HobbitTooltipProps {
  hobbit: Hobbit;
  position: TooltipPosition;
  onSelect: () => void;
  onDelete: () => void;
  onComplete: () => void;
  onHoldDelete: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

/**
 * HobbitTooltip - Hobbitドットのツールチップコンポーネント
 *
 * エリアに応じて異なるアクションボタンを表示:
 * - design/action: 詳細 + 削除
 * - hold_delete: 削除
 * - leave_action: 完了 + 削除
 */
export function HobbitTooltip({
  hobbit,
  position,
  onSelect,
  onDelete,
  onComplete,
  onHoldDelete,
  onMouseEnter,
  onMouseLeave,
}: HobbitTooltipProps) {
  const isChecklistArea =
    hobbit.area === "hold_delete" || hobbit.area === "leave_action";

  return createPortal(
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={(e) => e.stopPropagation()}
      className="hobbit-tooltip bg-white/98 pointer-events-auto fixed z-[99999] rounded-xl border border-white/60 shadow-xl backdrop-blur-md"
      style={{
        left: `${position.left}px`,
        top: `${position.top - 8}px`,
        transform: "translate(-50%, -100%)",
        minWidth: isChecklistArea ? "240px" : "200px",
        maxWidth: isChecklistArea ? "280px" : "240px",
        maxHeight: "400px",
        overflowY: "auto",
      }}
    >
      <div className="p-3">
        {/* ヘッダー */}
        <div className="mb-2 flex items-start justify-between">
          <h4 className="pr-2 text-sm tracking-wide text-gray-900">
            {hobbit.title}
          </h4>
          {hobbit.status === "released" && (
            <span className="whitespace-nowrap rounded-full bg-yellow-100 px-1.5 py-0.5 text-xs tracking-wide text-yellow-700">
              リリース済
            </span>
          )}
        </div>

        {/* 説明 */}
        {hobbit.description && (
          <p className="mb-3 text-xs leading-relaxed tracking-wide text-gray-600">
            {hobbit.description}
          </p>
        )}

        {/* Leave Action エリアのボタン */}
        {hobbit.area === "leave_action" && (
          <LeaveActionButtons
            status={hobbit.status}
            onComplete={onComplete}
            onDelete={onDelete}
          />
        )}

        {/* Hold Delete エリアのボタン */}
        {hobbit.area === "hold_delete" && (
          <HoldDeleteButtons onHoldDelete={onHoldDelete} />
        )}

        {/* Design/Action エリアのボタン */}
        {!isChecklistArea && (
          <DefaultButtons onSelect={onSelect} onDelete={onDelete} />
        )}
      </div>
    </div>,
    document.body
  );
}

function LeaveActionButtons({
  status,
  onComplete,
  onDelete,
}: {
  status: Hobbit["status"];
  onComplete: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="mt-3 space-y-2 border-t pt-3">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onComplete();
        }}
        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-400 py-2 text-xs tracking-wide text-white shadow-md transition-all duration-300 hover:shadow-lg"
      >
        <Sparkles className="h-3.5 w-3.5" />
        {status === "released" ? "完全完了" : "リリース完了"}
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-red-500 to-red-400 py-2 text-xs tracking-wide text-white shadow-md transition-all duration-300 hover:shadow-lg"
      >
        <Trash2 className="h-3.5 w-3.5" />
        削除する
      </button>
    </div>
  );
}

function HoldDeleteButtons({ onHoldDelete }: { onHoldDelete: () => void }) {
  return (
    <div className="mt-3 border-t pt-3">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onHoldDelete();
        }}
        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-purple-400 py-2 text-xs tracking-wide text-white shadow-md transition-all duration-300 hover:shadow-lg"
      >
        <Trash2 className="h-3.5 w-3.5" />
        削除
      </button>
    </div>
  );
}

function DefaultButtons({
  onSelect,
  onDelete,
}: {
  onSelect: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="mt-3 flex gap-2 border-t border-gray-200 pt-3">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-blue-400 px-3 py-2 tracking-wide text-white transition-all duration-200 hover:shadow-md"
      >
        <Eye className="h-3.5 w-3.5" />
        <span className="text-xs">詳細</span>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-red-500 to-red-400 px-3 py-2 tracking-wide text-white transition-all duration-200 hover:shadow-md"
      >
        <Trash2 className="h-3.5 w-3.5" />
        <span className="text-xs">削除</span>
      </button>
    </div>
  );
}
