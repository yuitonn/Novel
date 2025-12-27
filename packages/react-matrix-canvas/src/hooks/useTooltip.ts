import { useCallback, useEffect, useRef, useState } from "react";
import type { UseTooltipOptions, UseTooltipReturn } from "../types";

/**
 * useTooltip - ツールチップの表示/非表示を管理するカスタムフック
 */
export function useTooltip({
  elementRef,
  showDelay = 0,
  hideDelay = 200,
}: UseTooltipOptions): UseTooltipReturn {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const showTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updatePosition = useCallback(() => {
    const element = elementRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    setTooltipPosition({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX + rect.width / 2,
    });
  }, [elementRef]);

  const handleShowTooltip = useCallback(() => {
    // 非表示タイマーをキャンセル
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }

    // 表示遅延がある場合はタイマーをセット
    if (showDelay > 0) {
      showTimeoutRef.current = setTimeout(() => {
        updatePosition();
        setShowTooltip(true);
      }, showDelay);
    } else {
      updatePosition();
      setShowTooltip(true);
    }
  }, [updatePosition, showDelay]);

  const handleHideTooltip = useCallback(() => {
    // 表示タイマーをキャンセル
    if (showTimeoutRef.current) {
      clearTimeout(showTimeoutRef.current);
      showTimeoutRef.current = null;
    }

    // 遅延して非表示（ツールチップへのマウス移動を許可）
    hideTimeoutRef.current = setTimeout(() => {
      setShowTooltip(false);
    }, hideDelay);
  }, [hideDelay]);

  // クリーンアップ
  useEffect(() => {
    return () => {
      if (showTimeoutRef.current) {
        clearTimeout(showTimeoutRef.current);
      }
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  return {
    showTooltip,
    tooltipPosition,
    handleShowTooltip,
    handleHideTooltip,
  };
}
