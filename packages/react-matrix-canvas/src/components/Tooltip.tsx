import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { TooltipProps } from "../types";

/**
 * Tooltip - マーカーホバー時に表示されるツールチップ
 */
export function Tooltip({
  content,
  position,
  visible,
  onMouseEnter,
  onMouseLeave,
  className = "",
  style,
}: TooltipProps) {
  if (!visible) return null;

  const defaultStyle: CSSProperties = {
    position: "fixed",
    left: position.left,
    top: position.top - 8,
    transform: "translate(-50%, -100%)",
    backgroundColor: "white",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "8px 12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    zIndex: 9999,
    minWidth: "100px",
    maxWidth: "300px",
  };

  const tooltipStyle: CSSProperties = {
    ...defaultStyle,
    ...style,
  };

  return createPortal(
    <div
      className={`react-matrix-canvas-tooltip ${className}`}
      style={tooltipStyle}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {content}
    </div>,
    document.body
  );
}
