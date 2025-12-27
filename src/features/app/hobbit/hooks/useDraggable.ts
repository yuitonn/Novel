import type { HobbitAreaType } from "@/types";
import { useCallback, useEffect, useState, type RefObject } from "react";
import { calculateAreaFromPosition } from "../domain";

interface UseDraggableOptions {
  /** ドラッグ対象の要素のref */
  elementRef: RefObject<HTMLElement | null>;
  /** 位置変更時のコールバック */
  onPositionChange: (
    position: { x: number; y: number },
    area: HobbitAreaType
  ) => void;
  /** ドラッグ終了時のコールバック */
  onDragEnd?: () => void;
  /** 現在のエリア */
  currentArea: HobbitAreaType;
}

interface UseDraggableReturn {
  /** ドラッグ中かどうか */
  isDragging: boolean;
  /** mousedownイベントハンドラ */
  handleMouseDown: (e: React.MouseEvent) => void;
}

/**
 * useDraggable - ドラッグ処理を管理するカスタムフック
 *
 * @example
 * ```tsx
 * const { isDragging, handleMouseDown } = useDraggable({
 *   elementRef: dotRef,
 *   onPositionChange: (pos, area) => onUpdate({ position: pos, area }),
 *   onDragEnd: () => console.log('drag ended'),
 *   currentArea: hobbit.area,
 * });
 * ```
 */
export function useDraggable({
  elementRef,
  onPositionChange,
  onDragEnd,
}: UseDraggableOptions): UseDraggableReturn {
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const element = elementRef.current;
      if (!element?.parentElement) return;

      const parent = element.parentElement;
      const rect = parent.getBoundingClientRect();

      // 座標を0-100%に変換
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      // 座標を0-100の範囲にクランプ
      const clampedX = Math.max(0, Math.min(100, x));
      const clampedY = Math.max(0, Math.min(100, y));

      // エリアを計算
      const newArea = calculateAreaFromPosition(clampedX, clampedY);

      onPositionChange({ x: clampedX, y: clampedY }, newArea);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      onDragEnd?.();
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, elementRef, onPositionChange, onDragEnd]);

  return {
    isDragging,
    handleMouseDown,
  };
}
