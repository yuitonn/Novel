import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Eye, Trash2, Sparkles } from 'lucide-react';
import { NovelLabelModal } from '../novel/NovelLabelModal';
import { DeleteConfirmModal } from '../../common/DeleteConfirmModal';
import type { Hobbit, Novel } from '../../../types';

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
  const [tooltipPosition, setTooltipPosition] = useState<{ top: number; left: number } | null>(
    null
  );
  const [isNovelModalOpen, setIsNovelModalOpen] = useState(false);
  const [isDeleteConfirmModalOpen, setIsDeleteConfirmModalOpen] = useState(false);
  const [isHoldDeleteModalOpen, setIsHoldDeleteModalOpen] = useState(false);
  const [isLeaveActionModalOpen, setIsLeaveActionModalOpen] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // ツールチップの位置を更新
  const updateTooltipPosition = () => {
    if (!dotRef.current) return;
    const rect = dotRef.current.getBoundingClientRect();
    setTooltipPosition({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX + rect.width / 2,
    });
  };

  // ツールチップを表示
  const handleShowTooltip = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    updateTooltipPosition();
    setShowTooltip(true);
  };

  // ツールチップを隠す（遅延付き）
  const handleHideTooltip = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setShowTooltip(false);
    }, 200);
  };

  // クリーンアップ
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

      // quadrantを位置から判定
      let newQuadrant = hobbit.quadrant;
      if (x < 50 && y < 50) newQuadrant = 'design';
      else if (x >= 50 && y < 50) newQuadrant = 'action';
      else if (x < 50 && y >= 50) newQuadrant = 'hold_delete';
      else if (x >= 50 && y >= 50) newQuadrant = 'leave_action';

      onUpdate({
        position: {
          x: Math.max(0, Math.min(100, x)),
          y: Math.max(0, Math.min(100, y)),
        },
        quadrant: newQuadrant,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (onDragEnd) {
        onDragEnd();
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, hobbit.quadrant, onUpdate, onDragEnd]);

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

  const isChecklistQuadrant =
    hobbit.quadrant === 'hold_delete' || hobbit.quadrant === 'leave_action';

  const handleComplete = (e: React.MouseEvent) => {
    e.stopPropagation();

    // Leave or Actionの場合はモーダル表示
    if (hobbit.quadrant === 'leave_action') {
      setIsLeaveActionModalOpen(true);
    }
  };

  const handleHoldDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Hold or delete → モーダル表示
    setIsHoldDeleteModalOpen(true);
  };

  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdate({ status: 'completed' });
    setIsNovelModalOpen(false);
  };

  const getQuadrantConfig = () => {
    switch (hobbit.quadrant) {
      case 'leave_action':
        return {
          button: 'from-yellow-500 to-yellow-400',
          completeButton: hobbit.status === 'released' ? '完全完了' : 'リリース完了',
          showNovel: hobbit.status === 'released',
        };
      case 'hold_delete':
        return {
          button: 'from-purple-500 to-purple-400',
          completeButton: '完了する',
          showNovel: false,
        };
      default:
        return null;
    }
  };

  const config = getQuadrantConfig();

  return (
    <>
      <div
        ref={dotRef}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleShowTooltip}
        onMouseLeave={handleHideTooltip}
        className="hobbit-dot absolute w-5 h-5 rounded-full shadow-lg cursor-move transition-all duration-300 hover:scale-125 hover:z-50 z-20"
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
          transform: 'translate(-50%, -50%)',
          backgroundColor:
            hobbit.status === 'released'
              ? '#9E9E9E'
              : hobbit.quadrant === 'design'
                ? '#C2185B'
                : hobbit.quadrant === 'action'
                  ? '#1976D2'
                  : hobbit.quadrant === 'hold_delete'
                    ? '#7B1FA2'
                    : '#F57C00',
        }}
      />

      {/* Tooltip - Portal で body 直下に表示 */}
      {showTooltip &&
        !isDragging &&
        tooltipPosition &&
        (createPortal(
          <div
            ref={tooltipRef}
            onMouseEnter={handleShowTooltip}
            onMouseLeave={handleHideTooltip}
            onMouseDown={(e) => e.stopPropagation()}
            className="hobbit-tooltip fixed z-[99999] bg-white/98 backdrop-blur-md rounded-xl shadow-xl border border-white/60 pointer-events-auto"
            style={{
              left: `${tooltipPosition.left}px`,
              top: `${tooltipPosition.top - 8}px`,
              transform: 'translate(-50%, -100%)',
              minWidth: isChecklistQuadrant ? '240px' : '200px',
              maxWidth: isChecklistQuadrant ? '280px' : '240px',
              maxHeight: '400px',
              overflowY: 'auto',
            }}
          >
            <div className="p-3">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm text-gray-900 pr-2 tracking-wide">{hobbit.title}</h4>
                {hobbit.status === 'released' && (
                  <span className="px-1.5 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full tracking-wide whitespace-nowrap">
                    リリース済
                  </span>
                )}
              </div>

              {hobbit.description && (
                <p className="text-xs text-gray-600 mb-3 tracking-wide leading-relaxed">
                  {hobbit.description}
                </p>
              )}

              {/* Leave or Actionの完了ボタン */}
              {hobbit.quadrant === 'leave_action' && (
                <div className="mt-3 border-t pt-3 space-y-2">
                  <button
                    onClick={handleComplete}
                    className="w-full py-2 bg-gradient-to-r from-yellow-500 to-yellow-400 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-xs tracking-wide flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {hobbit.status === 'released' ? '完全完了' : 'リリース完了'}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsDeleteConfirmModalOpen(true);
                    }}
                    className="w-full py-2 bg-gradient-to-r from-red-500 to-red-400 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-xs tracking-wide flex items-center justify-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    削除する
                  </button>
                </div>
              )}

              {/* Hold or Deleteの削除ボタン */}
              {hobbit.quadrant === 'hold_delete' && (
                <div className="mt-3 border-t pt-3">
                  <button
                    onClick={handleHoldDeleteClick}
                    className="w-full py-2 bg-gradient-to-r from-purple-500 to-purple-400 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-xs tracking-wide flex items-center justify-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    削除
                  </button>
                </div>
              )}

              {/* アクションボタン（Design/Actionのみ） */}
              {!isChecklistQuadrant && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200">
                  <button
                    onClick={handleViewClick}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-lg hover:shadow-md transition-all duration-200 tracking-wide"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span className="text-xs">詳細</span>
                  </button>
                  <button
                    onClick={handleDeleteClick}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r from-red-500 to-red-400 text-white rounded-lg hover:shadow-md transition-all duration-200 tracking-wide"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="text-xs">削除</span>
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body
        ) as unknown as React.ReactNode)}

      {/* Novelモーダル */}
      {isNovelModalOpen && (
        <NovelLabelModal
          designId={hobbit.id}
          hobbitId={hobbit.id}
          onCreateNovel={handleNovelComplete}
          onClose={() => {
            // Novel記録せずに完了
            onUpdate({ status: 'completed' });
            setIsNovelModalOpen(false);
          }}
        />
      )}

      {/* 削除確認モーダル */}
      {isDeleteConfirmModalOpen && (
        <DeleteConfirmModal
          title={hobbit.title}
          onConfirm={onDelete}
          onCancel={() => setIsDeleteConfirmModalOpen(false)}
        />
      )}

      {/* Hold or Delete削除確認モーダル */}
      {isHoldDeleteModalOpen && (
        <DeleteConfirmModal
          title={hobbit.title}
          onConfirm={() => {
            onUpdate({ status: 'deleted' });
            setIsHoldDeleteModalOpen(false);
          }}
          onCancel={() => setIsHoldDeleteModalOpen(false)}
        />
      )}

      {/* Leave or Action モーダル */}
      {isLeaveActionModalOpen && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-xl text-gray-900">
              {hobbit.status === 'released' ? '完全完了しますか？' : 'リリース完了しますか？'}
            </h3>
            <p className="text-sm text-gray-600">
              {hobbit.status === 'released'
                ? 'このタスクを完全完了にして、Novelを獲得します。'
                : 'このタスクをリリース完了状態にします。その後、完全完了を目指すことができます。'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (hobbit.status === 'released') {
                    // 完全完了 → Novel表示
                    setIsLeaveActionModalOpen(false);
                    setIsNovelModalOpen(true);
                  } else {
                    // リリース完了
                    onUpdate({ status: 'released' });
                    setIsLeaveActionModalOpen(false);
                  }
                }}
                className="flex-1 py-2.5 bg-gradient-to-r from-yellow-500 to-yellow-400 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                {hobbit.status === 'released' ? '完全完了' : 'リリース完了'}
              </button>
              <button
                onClick={() => setIsLeaveActionModalOpen(false)}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-300"
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
