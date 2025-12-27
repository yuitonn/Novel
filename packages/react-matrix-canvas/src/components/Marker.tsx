import type { CSSProperties, ReactNode } from "react";
import { useCallback, useRef, useState } from "react";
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
  position: initialPosition,
  zoneId,
  data,
  onPositionChange,
  onZoneChange,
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
  const { canvasRef, getZoneFromPosition, getDefaultPosition, setIsDragging } =
    useMatrixContext();

  // 位置の状態管理
  const [currentPosition, setCurrentPosition] = useState<Position>(() => {
    if (initialPosition) return initialPosition;
    if (zoneId) return getDefaultPosition(zoneId);
    return { x: 50, y: 50 };
  });

  const [currentZoneId, setCurrentZoneId] = useState<string | undefined>(
    zoneId
  );

  const [isHovered, setIsHovered] = useState(false);

  // 位置変更ハンドラ
  const handlePositionChange = useCallback(
    (newPosition: Position) => {
      // クランプ
      const clampedPosition: Position = {
        x: Math.max(0, Math.min(100, newPosition.x)),
        y: Math.max(0, Math.min(100, newPosition.y)),
      };

      setCurrentPosition(clampedPosition);
      onPositionChange?.(clampedPosition);

      // ゾーン変更チェック
      const newZoneId = getZoneFromPosition(clampedPosition);
      if (newZoneId && newZoneId !== currentZoneId) {
        onZoneChange?.(newZoneId, currentZoneId ?? "");
        setCurrentZoneId(newZoneId);
      }
    },
    [currentZoneId, getZoneFromPosition, onPositionChange, onZoneChange]
  );

  // ドラッグ開始ハンドラ
  const handleDragStart = useCallback(() => {
    setIsDragging(true);
  }, [setIsDragging]);

  // ドラッグ終了ハンドラ
  const handleDragEndInternal = useCallback(() => {
    setIsDragging(false);
    onDragEnd?.();
  }, [setIsDragging, onDragEnd]);

  // ドラッグ処理
  const { isDragging, handleMouseDown } = useDraggable({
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

  // クリックハンドラ
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onClick?.();
    },
    [onClick]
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
        x: currentPosition.x + dx,
        y: currentPosition.y + dy,
      });
    },
    [disabled, currentPosition, handlePositionChange, onClick]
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
    left: `${currentPosition.x}%`,
    top: `${currentPosition.y}%`,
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
