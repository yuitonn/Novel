import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { NovelLabelModal } from "@/features/app/novel";
import type { Hobbit, Novel } from "@/types";
import { useRef } from "react";
import { getHobbitDotColor } from "../domain";
import { useDraggable } from "../hooks/useDraggable";
import { useModalManager } from "../hooks/useModalManager";
import { useTooltip } from "../hooks/useTooltip";
import { HobbitTooltip } from "./HobbitTooltip";
import { LeaveActionModal } from "./LeaveActionModal";

interface HobbitDotProps {
  hobbit: Hobbit;
  position: { x: number; y: number };
  onSelect: () => void;
  onUpdate: (updates: Partial<Hobbit>) => void;
  onDelete: () => void;
  onCreateNovel: (novel: Novel) => void;
  onDragEnd?: () => void;
}

/**
 * HobbitDot - Hobbitをマトリクス上に表示するドットコンポーネント
 * カスタムフックで関心を分離: useDraggable, useTooltip, useModalManager
 */
export function HobbitDot({
  hobbit,
  position,
  onSelect,
  onUpdate,
  onDelete,
  onCreateNovel,
  onDragEnd,
}: HobbitDotProps) {
  const dotRef = useRef<HTMLDivElement>(null);

  // ドラッグ処理
  const { isDragging, handleMouseDown } = useDraggable({
    elementRef: dotRef,
    onPositionChange: (pos, area) => onUpdate({ position: pos, area }),
    onDragEnd,
    currentArea: hobbit.area,
  });

  // ツールチップ処理
  const { showTooltip, tooltipPosition, handleShowTooltip, handleHideTooltip } =
    useTooltip({ elementRef: dotRef });

  // モーダル状態管理
  const { openModals, openModal, closeModal } = useModalManager();

  // イベントハンドラ
  const handleComplete = () => {
    if (hobbit.area === "leave_action") {
      openModal("leaveAction");
    }
  };

  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdate({ status: "completed" });
    closeModal("novel");
  };

  const dotColor = getHobbitDotColor(hobbit.area, hobbit.status);

  return (
    <>
      {/* ドット本体 */}
      <div
        ref={dotRef}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleShowTooltip}
        onMouseLeave={handleHideTooltip}
        className="hobbit-dot absolute z-20 h-5 w-5 cursor-move rounded-full shadow-lg transition-all duration-300 hover:z-50 hover:scale-125"
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
          transform: "translate(-50%, -50%)",
          backgroundColor: dotColor,
        }}
      />

      {/* ツールチップ */}
      {showTooltip && !isDragging && tooltipPosition && (
        <HobbitTooltip
          hobbit={hobbit}
          position={tooltipPosition}
          onSelect={onSelect}
          onDelete={() => openModal("deleteConfirm")}
          onComplete={handleComplete}
          onHoldDelete={() => openModal("holdDelete")}
          onMouseEnter={handleShowTooltip}
          onMouseLeave={handleHideTooltip}
        />
      )}

      {/* Novel作成モーダル */}
      {openModals.novel && (
        <NovelLabelModal
          designId=""
          hobbitId={hobbit.id}
          onCreateNovel={handleNovelComplete}
          onClose={() => {
            onUpdate({ status: "completed" });
            closeModal("novel");
          }}
        />
      )}

      {/* 削除確認モーダル */}
      {openModals.deleteConfirm && (
        <DeleteConfirmModal
          title={hobbit.title}
          onConfirm={onDelete}
          onCancel={() => closeModal("deleteConfirm")}
        />
      )}

      {/* Hold削除モーダル */}
      {openModals.holdDelete && (
        <DeleteConfirmModal
          title={hobbit.title}
          onConfirm={() => {
            onUpdate({ status: "deleted" });
            closeModal("holdDelete");
          }}
          onCancel={() => closeModal("holdDelete")}
        />
      )}

      {/* LeaveAction確認モーダル */}
      {openModals.leaveAction && (
        <LeaveActionModal
          hobbit={hobbit}
          onClose={() => closeModal("leaveAction")}
          onRelease={() => {
            onUpdate({ status: "released" });
            closeModal("leaveAction");
          }}
          onComplete={() => {
            closeModal("leaveAction");
            setTimeout(() => openModal("novel"), 50);
          }}
        />
      )}
    </>
  );
}
