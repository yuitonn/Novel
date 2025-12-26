import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { ModalContainer, ModalOverlay } from "@/components/Modal";
import { getActionAreaConfig } from "@/features/app/action/domain";
import { NovelLabelModal } from "@/features/app/novel";
import type { Hobbit, Novel } from "@/types";
import { Eye, Sparkles, Trash2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface HobbitDotProps {
  hobbit: Hobbit;
  position: { x: number; y: number };
  onSelect: () => void;
  onUpdate: (updates: Partial<Hobbit>) => void;
  onDelete: () => void;
  onCreateNovel: (novel: Novel) => void;
  onDragEnd?: () => void;
}

export function HobbitDot({
  hobbit,
  position,
  onSelect,
  onUpdate,
  onDelete,
  onCreateNovel,
  onDragEnd,
}: HobbitDotProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [isNovelModalOpen, setIsNovelModalOpen] = useState(false);
  const [isDeleteConfirmModalOpen, setIsDeleteConfirmModalOpen] =
    useState(false);
  const [isHoldDeleteModalOpen, setIsHoldDeleteModalOpen] = useState(false);
  const [isLeaveActionModalOpen, setIsLeaveActionModalOpen] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const updateTooltipPosition = () => {
    if (!dotRef.current) return;
    const rect = dotRef.current.getBoundingClientRect();
    setTooltipPosition({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX + rect.width / 2,
    });
  };

  const handleShowTooltip = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    updateTooltipPosition();
    setShowTooltip(true);
  };

  const handleHideTooltip = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setShowTooltip(false);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!dotRef.current?.parentElement) return;

      const parent = dotRef.current.parentElement;
      const rect = parent.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      let newArea = hobbit.area;
      if (x < 50 && y < 50) newArea = "design";
      else if (x >= 50 && y < 50) newArea = "action";
      else if (x < 50 && y >= 50) newArea = "hold_delete";
      else if (x >= 50 && y >= 50) newArea = "leave_action";

      onUpdate({
        position: {
          x: Math.max(0, Math.min(100, x)),
          y: Math.max(0, Math.min(100, y)),
        },
        area: newArea,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (onDragEnd) {
        onDragEnd();
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, hobbit.area, onUpdate, onDragEnd]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
    setShowTooltip(false);
  };

  const handleViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect();
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDeleteConfirmModalOpen(true);
  };

  const isChecklistArea =
    hobbit.area === "hold_delete" || hobbit.area === "leave_action";

  const handleComplete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hobbit.area === "leave_action") {
      setIsLeaveActionModalOpen(true);
    }
  };

  const handleHoldDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsHoldDeleteModalOpen(true);
  };

  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdate({ status: "completed" });
    setIsNovelModalOpen(false);
  };

  const config = getActionAreaConfig(hobbit.area, hobbit.status);

  return (
    <>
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
          backgroundColor:
            hobbit.status === "released"
              ? "#9E9E9E"
              : hobbit.area === "design"
                ? "#C2185B"
                : hobbit.area === "action"
                  ? "#1976D2"
                  : hobbit.area === "hold_delete"
                    ? "#7B1FA2"
                    : "#F57C00",
        }}
      />

      {showTooltip &&
        !isDragging &&
        tooltipPosition &&
        (createPortal(
          <div
            ref={tooltipRef}
            onMouseEnter={handleShowTooltip}
            onMouseLeave={handleHideTooltip}
            onMouseDown={(e) => e.stopPropagation()}
            className="hobbit-tooltip bg-white/98 pointer-events-auto fixed z-[99999] rounded-xl border border-white/60 shadow-xl backdrop-blur-md"
            style={{
              left: `${tooltipPosition.left}px`,
              top: `${tooltipPosition.top - 8}px`,
              transform: "translate(-50%, -100%)",
              minWidth: isChecklistArea ? "240px" : "200px",
              maxWidth: isChecklistArea ? "280px" : "240px",
              maxHeight: "400px",
              overflowY: "auto",
            }}
          >
            <div className="p-3">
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

              {hobbit.description && (
                <p className="mb-3 text-xs leading-relaxed tracking-wide text-gray-600">
                  {hobbit.description}
                </p>
              )}

              {hobbit.area === "leave_action" && (
                <div className="mt-3 space-y-2 border-t pt-3">
                  <button
                    onClick={handleComplete}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-400 py-2 text-xs tracking-wide text-white shadow-md transition-all duration-300 hover:shadow-lg"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {hobbit.status === "released" ? "完全完了" : "リリース完了"}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsDeleteConfirmModalOpen(true);
                    }}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-red-500 to-red-400 py-2 text-xs tracking-wide text-white shadow-md transition-all duration-300 hover:shadow-lg"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    削除する
                  </button>
                </div>
              )}

              {hobbit.area === "hold_delete" && (
                <div className="mt-3 border-t pt-3">
                  <button
                    onClick={handleHoldDeleteClick}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-purple-400 py-2 text-xs tracking-wide text-white shadow-md transition-all duration-300 hover:shadow-lg"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    削除
                  </button>
                </div>
              )}

              {!isChecklistArea && (
                <div className="mt-3 flex gap-2 border-t border-gray-200 pt-3">
                  <button
                    onClick={handleViewClick}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-blue-400 px-3 py-2 tracking-wide text-white transition-all duration-200 hover:shadow-md"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span className="text-xs">詳細</span>
                  </button>
                  <button
                    onClick={handleDeleteClick}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-red-500 to-red-400 px-3 py-2 tracking-wide text-white transition-all duration-200 hover:shadow-md"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span className="text-xs">削除</span>
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body
        ) as unknown as React.ReactNode)}

      {isNovelModalOpen && (
        <NovelLabelModal
          designId={hobbit.id}
          hobbitId={hobbit.id}
          onCreateNovel={handleNovelComplete}
          onClose={() => {
            onUpdate({ status: "completed" });
            setIsNovelModalOpen(false);
          }}
        />
      )}

      {isDeleteConfirmModalOpen && (
        <DeleteConfirmModal
          title={hobbit.title}
          onConfirm={onDelete}
          onCancel={() => setIsDeleteConfirmModalOpen(false)}
        />
      )}

      {isHoldDeleteModalOpen && (
        <DeleteConfirmModal
          title={hobbit.title}
          onConfirm={() => {
            onUpdate({ status: "deleted" });
            setIsHoldDeleteModalOpen(false);
          }}
          onCancel={() => setIsHoldDeleteModalOpen(false)}
        />
      )}

      {isLeaveActionModalOpen && (
        <ModalOverlay
          onClose={() => setIsLeaveActionModalOpen(false)}
          zIndex={100000}
        >
          <ModalContainer size="sm">
            <div className="p-6">
              <h3 className="mb-3 text-xl text-gray-900">
                {hobbit.status === "released"
                  ? "完全完了しますか？"
                  : "リリース完了しますか？"}
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-gray-600">
                {hobbit.status === "released"
                  ? "このタスクを完全完了にして、Novelを獲得します。"
                  : "このタスクをリリース完了状態にします。その後、完全完了を目指すことができます。"}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsLeaveActionModalOpen(false)}
                  className="flex-1 rounded-xl bg-gray-100 py-2.5 text-gray-700 transition-all duration-200 hover:bg-gray-200"
                >
                  キャンセル
                </button>
                <button
                  onClick={() => {
                    if (hobbit.status === "released") {
                      setIsLeaveActionModalOpen(false);
                      setIsNovelModalOpen(true);
                    } else {
                      onUpdate({ status: "released" });
                      setIsLeaveActionModalOpen(false);
                    }
                  }}
                  className="flex-1 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-400 py-2.5 text-white shadow-md transition-all duration-200 hover:shadow-lg"
                >
                  {hobbit.status === "released" ? "完全完了" : "リリース完了"}
                </button>
              </div>
            </div>
          </ModalContainer>
        </ModalOverlay>
      )}
    </>
  );
}
