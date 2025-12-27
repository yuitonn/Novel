import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

export interface TooltipPosition {
  top: number;
  left: number;
}

interface UseTooltipOptions {
  /** ツールチップを表示する対象要素のref */
  elementRef: RefObject<HTMLElement | null>;
  /** 非表示までの遅延時間（ms） */
  hideDelay?: number;
}

interface UseTooltipReturn {
  /** ツールチップを表示するかどうか */
  showTooltip: boolean;
  /** ツールチップの位置 */
  tooltipPosition: TooltipPosition | null;
  /** マウスエンター時のハンドラ */
  handleShowTooltip: () => void;
  /** マウスリーブ時のハンドラ */
  handleHideTooltip: () => void;
}

/**
 * useTooltip - ツールチップの表示/非表示を管理するカスタムフック
 *
 * @example
 * ```tsx
 * const { showTooltip, tooltipPosition, handleShowTooltip, handleHideTooltip } = useTooltip({
 *   elementRef: dotRef,
 *   hideDelay: 200,
 * });
 * ```
 */
export function useTooltip({
  elementRef,
  hideDelay = 200,
}: UseTooltipOptions): UseTooltipReturn {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] =
    useState<TooltipPosition | null>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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
    updatePosition();
    setShowTooltip(true);
  }, [updatePosition]);

  const handleHideTooltip = useCallback(() => {
    // 遅延して非表示（ツールチップへのマウス移動を許可）
    hideTimeoutRef.current = setTimeout(() => {
      setShowTooltip(false);
    }, hideDelay);
  }, [hideDelay]);

  // クリーンアップ
  useEffect(() => {
    return () => {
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
