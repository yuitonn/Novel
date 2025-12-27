import type { CSSProperties } from "react";
import type { ZoneProps } from "../types";

/**
 * Zone - マトリクスの各ゾーンを表示するコンポーネント
 */
export function Zone({ config, className = "", style, children }: ZoneProps) {
  const zoneStyle: CSSProperties = {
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
      className={`react-matrix-canvas-zone ${className}`}
      style={zoneStyle}
      data-zone-id={config.id}
    >
      {children ??
        (config.label && <span style={labelStyle}>{config.label}</span>)}
    </div>
  );
}
