import { useCallback, useEffect, useRef, useState } from "react";
import type {
  Position,
  UseDraggableOptions,
  UseDraggableReturn,
} from "../types";

/**
 * useDraggable - ドラッグ処理を管理するカスタムフック
 */
export function useDraggable({
  containerRef,
  onPositionChange,
  onDragStart,
  onDragEnd,
  disabled = false,
}: UseDraggableOptions): UseDraggableReturn {
  const [isDragging, setIsDragging] = useState(false);
  // 実際にドラッグ（移動）が発生したかを追跡
  const hasDraggedRef = useRef(false);
  // ドラッグ終了時刻を記録
  const dragEndTimeRef = useRef(0);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (disabled) return;
      e.stopPropagation();
      e.preventDefault();
      hasDraggedRef.current = false;
      setIsDragging(true);
      onDragStart?.();
    },
    [disabled, onDragStart]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;

      // 移動が発生したことを記録
      hasDraggedRef.current = true;

      const rect = container.getBoundingClientRect();

      // 座標を0-100%に変換
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      // 座標を0-100の範囲にクランプ
      const clampedPosition = clampPosition({ x, y });

      onPositionChange?.(clampedPosition);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      dragEndTimeRef.current = Date.now();
      onDragEnd?.();
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, containerRef, onPositionChange, onDragEnd]);

  return {
    isDragging,
    handleMouseDown,
    hasDraggedRef,
    dragEndTimeRef,
  };
}

/**
 * 座標を0-100の範囲にクランプ（純粋関数版）
 * テスト用にエクスポート
 */
export function clampPosition(position: Position): Position {
  return {
    x: Math.max(0, Math.min(100, position.x)),
    y: Math.max(0, Math.min(100, position.y)),
  };
}
