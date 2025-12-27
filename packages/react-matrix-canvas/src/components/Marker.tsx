import type { CSSProperties, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMatrixContext } from "../context/MatrixContext";
import { useDraggable } from "../hooks/useDraggable";
import { useTooltip } from "../hooks/useTooltip";
import type { MarkerProps, Position } from "../types";
import { Tooltip } from "./Tooltip";

const DEFAULT_SIZE = 20;
const DEFAULT_COLOR = "#3b82f6";
const KEYBOARD_STEP = 2; // 矢印キーでの移動量（%）

/**
 * Marker - マトリクス上に配置されるドラッグ可能なマーカー
 */
export function Marker<T = unknown>({
  id,
  position: externalPosition,
  areaId: externalAreaId,
  data,
  onPositionChange,
  onAreaChange,
  onDragEnd,
  onClick,
  tooltip,
  renderTooltip,
  children,
  disabled = false,
  size = DEFAULT_SIZE,
  color = DEFAULT_COLOR,
  hoverScale,
  className = "",
  hoverClassName = "",
  style,
  hoverStyle,
}: MarkerProps<T>) {
  const markerRef = useRef<HTMLDivElement>(null);
  const { canvasRef, getAreaFromPosition, getDefaultPosition, setIsDragging } =
    useMatrixContext();

  // 位置の状態管理（初期値のみ外部から取得、以降は内部管理）
  const [internalPosition, setInternalPosition] = useState<Position>(() => {
    if (externalPosition) return externalPosition;
    if (externalAreaId) return getDefaultPosition(externalAreaId);
    return { x: 50, y: 50 };
  });

  // 外部からのposition変更を反映（ドラッグ中は無視、かつ明示的に異なる場合のみ）
  const isDraggingRef = useRef(false);
  const lastExternalPositionRef = useRef(externalPosition);

  useEffect(() => {
    // 初回レンダリング後、外部位置が明示的に変更された場合のみ反映
    // ドラッグ中は無視
    if (
      externalPosition &&
      !isDraggingRef.current &&
      lastExternalPositionRef.current !== externalPosition &&
      (lastExternalPositionRef.current?.x !== externalPosition.x ||
        lastExternalPositionRef.current?.y !== externalPosition.y)
    ) {
      setInternalPosition(externalPosition);
    }
    lastExternalPositionRef.current = externalPosition;
  }, [externalPosition]);

  const [currentAreaId, setCurrentAreaId] = useState<string | undefined>(
    externalAreaId
  );

  // 外部からのareaId変更を反映
  useEffect(() => {
    if (externalAreaId) {
      setCurrentAreaId(externalAreaId);
    }
  }, [externalAreaId]);

  const [isHovered, setIsHovered] = useState(false);

  // 位置変更ハンドラ
  const handlePositionChange = useCallback(
    (newPosition: Position) => {
      // クランプ
      const clampedPosition: Position = {
        x: Math.max(0, Math.min(100, newPosition.x)),
        y: Math.max(0, Math.min(100, newPosition.y)),
      };

      setInternalPosition(clampedPosition);
      onPositionChange?.(clampedPosition);

      // エリア変更チェック
      const newAreaId = getAreaFromPosition(clampedPosition);
      if (newAreaId && newAreaId !== currentAreaId) {
        onAreaChange?.(newAreaId, currentAreaId ?? "");
        setCurrentAreaId(newAreaId);
      }
    },
    [currentAreaId, getAreaFromPosition, onPositionChange, onAreaChange]
  );

  // ドラッグ開始ハンドラ
  const handleDragStart = useCallback(() => {
    isDraggingRef.current = true;
    setIsDragging(true);
  }, [setIsDragging]);

  // ドラッグ終了ハンドラ
  const handleDragEndInternal = useCallback(() => {
    isDraggingRef.current = false;
    setIsDragging(false);
    onDragEnd?.();
  }, [setIsDragging, onDragEnd]);

  // ドラッグ処理
  const { isDragging, handleMouseDown, hasDraggedRef, dragEndTimeRef } =
    useDraggable({
      elementRef: markerRef,
      containerRef: canvasRef,
      onPositionChange: handlePositionChange,
      onDragStart: handleDragStart,
      onDragEnd: handleDragEndInternal,
      disabled,
    });

  // ツールチップ処理
  const { showTooltip, tooltipPosition, handleShowTooltip, handleHideTooltip } =
    useTooltip({
      elementRef: markerRef,
      hideDelay: 200,
    });

  // マウスエンター/リーブハンドラ
  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    handleShowTooltip();
  }, [handleShowTooltip]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    handleHideTooltip();
  }, [handleHideTooltip]);

  // クリックハンドラ（ドラッグ終了直後は無視）
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      // 実際にドラッグ（移動）が発生した場合はクリックを無視
      if (hasDraggedRef.current) {
        return;
      }
      // ドラッグ終了直後（150ms以内）のクリックは無視
      const timeSinceDragEnd = Date.now() - (dragEndTimeRef.current ?? 0);
      if (timeSinceDragEnd < 150) {
        return;
      }
      onClick?.();
    },
    [onClick, hasDraggedRef, dragEndTimeRef]
  );

  // キーボードハンドラ
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;

      let dx = 0;
      let dy = 0;

      switch (e.key) {
        case "ArrowUp":
          dy = -KEYBOARD_STEP;
          break;
        case "ArrowDown":
          dy = KEYBOARD_STEP;
          break;
        case "ArrowLeft":
          dx = -KEYBOARD_STEP;
          break;
        case "ArrowRight":
          dx = KEYBOARD_STEP;
          break;
        case "Enter":
        case " ":
          onClick?.();
          e.preventDefault();
          return;
        default:
          return;
      }

      e.preventDefault();
      handlePositionChange({
        x: internalPosition.x + dx,
        y: internalPosition.y + dy,
      });
    },
    [disabled, internalPosition, handlePositionChange, onClick]
  );

  // ツールチップコンテンツの解決
  const resolveTooltipContent = (): ReactNode => {
    if (!tooltip) return null;
    if (typeof tooltip === "function") {
      return tooltip(data as T);
    }
    return tooltip;
  };

  // ホバー時のスケール変換
  const scaleTransform =
    isHovered && hoverScale && !isDragging ? `scale(${hoverScale})` : "";

  const markerStyle: CSSProperties = {
    position: "absolute",
    left: `${internalPosition.x}%`,
    top: `${internalPosition.y}%`,
    transform: `translate(-50%, -50%) ${scaleTransform}`.trim(),
    width: size,
    height: size,
    borderRadius: "50%",
    backgroundColor: color,
    cursor: disabled ? "default" : "move",
    zIndex: isDragging ? 1000 : isHovered ? 50 : 10,
    transition: isDragging ? "none" : "transform 0.3s, box-shadow 0.2s",
    boxShadow: isDragging
      ? "0 4px 12px rgba(0,0,0,0.3)"
      : "0 2px 4px rgba(0,0,0,0.2)",
    ...style,
    ...(isHovered && !isDragging ? hoverStyle : {}),
  };

  const tooltipContent = resolveTooltipContent();
  const shouldShowTooltip = showTooltip && !isDragging && tooltipPosition;

  // カスタムツールチップレンダリング
  if (renderTooltip && shouldShowTooltip) {
    return (
      <>
        <div
          ref={markerRef}
          className={`react-matrix-canvas-marker ${className} ${isHovered && !isDragging ? hoverClassName : ""}`}
          style={markerStyle}
          data-marker-id={id}
          onMouseDown={handleMouseDown}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label={`Marker ${id}`}
        >
          {children}
        </div>
        {renderTooltip({
          data: data as T,
          position: tooltipPosition,
          onMouseEnter: handleShowTooltip,
          onMouseLeave: handleHideTooltip,
        })}
      </>
    );
  }

  return (
    <>
      <div
        ref={markerRef}
        className={`react-matrix-canvas-marker ${className} ${isHovered && !isDragging ? hoverClassName : ""}`}
        style={markerStyle}
        data-marker-id={id}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={`Marker ${id}`}
      >
        {children}
      </div>

      {tooltipContent && shouldShowTooltip && (
        <Tooltip
          content={tooltipContent}
          position={tooltipPosition}
          visible={true}
          onMouseEnter={handleShowTooltip}
          onMouseLeave={handleHideTooltip}
        />
      )}
    </>
  );
}
