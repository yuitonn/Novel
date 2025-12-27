import { getHobbitAreaFromPosition } from "@/domain";
import type { HobbitAreaType } from "@/types";
import React, { useRef, useState } from "react";

interface UseCanvasInteractionReturn {
  canvasRef: React.RefObject<HTMLDivElement | null>;
  showForm: boolean;
  selectedArea: HobbitAreaType;
  clickPosition: { x: number; y: number } | null;
  isDraggingHobbit: boolean;
  handleCanvasClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  handleDragEnd: () => void;
  closeForm: () => void;
}

/**
 * useCanvasInteraction - Canvas上のクリック・ドラッグ操作を管理
 */
export function useCanvasInteraction(): UseCanvasInteractionReturn {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedArea, setSelectedArea] = useState<HobbitAreaType>("design");
  const [clickPosition, setClickPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [isDraggingHobbit, setIsDraggingHobbit] = useState(false);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDraggingHobbit) return;

    const target = e.target as HTMLElement;
    if (
      target.closest(".hobbit-dot") ||
      target.closest(".hobbit-tooltip") ||
      target.closest("button")
    ) {
      return;
    }

    const rect = canvasRef.current!.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setSelectedArea(getHobbitAreaFromPosition(x, y));
    setClickPosition({ x, y });
    setShowForm(true);
  };

  const handleDragEnd = () => {
    setIsDraggingHobbit(true);
    setTimeout(() => setIsDraggingHobbit(false), 150);
  };

  const closeForm = () => {
    setShowForm(false);
    setClickPosition(null);
  };

  return {
    canvasRef,
    showForm,
    selectedArea,
    clickPosition,
    isDraggingHobbit,
    handleCanvasClick,
    handleDragEnd,
    closeForm,
  };
}
