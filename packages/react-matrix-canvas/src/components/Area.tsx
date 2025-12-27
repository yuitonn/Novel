import type { CSSProperties } from "react";
import type { AreaProps } from "../types";

/**
 * Area - マトリクスの各エリアを表示するコンポーネント
 */
export function Area({ config, className = "", style, children }: AreaProps) {
  const areaStyle: CSSProperties = {
    backgroundColor: config.backgroundColor ?? "transparent",
    position: "relative",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    padding: "12px",
    ...style,
  };

  const labelStyle: CSSProperties = {
    color: config.labelColor ?? "#666",
    fontSize: "14px",
    fontWeight: 500,
    userSelect: "none",
  };

  return (
    <div
      className={`react-matrix-canvas-area ${className}`}
      style={areaStyle}
      data-area-id={config.id}
    >
      {children ??
        (config.label && <span style={labelStyle}>{config.label}</span>)}
    </div>
  );
}
