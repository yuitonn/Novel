import type { CSSProperties } from "react";
import { useCallback, useMemo, useRef } from "react";
import {
  MatrixProvider,
  useMatrixContextOptional,
} from "../context/MatrixContext";
import type {
  GridConfig,
  MatrixCanvasProps,
  Position,
  ZoneConfig,
} from "../types";
import { Zone } from "./Zone";

/**
 * MatrixCanvas - マトリクスキャンバスのメインコンポーネント
 */
export function MatrixCanvas({
  zones = [],
  grid,
  onCanvasClick,
  dragEndClickDelay = 0,
  renderZone,
  className = "",
  style,
  children,
}: MatrixCanvasProps) {
  // グリッド設定の自動計算
  const computedGrid = useMemo<GridConfig | null>(() => {
    if (grid) return grid;
    if (zones.length === 0) return null;

    // ゾーンから最大行・列を計算
    const maxRow = Math.max(...zones.map((z) => z.position.row)) + 1;
    const maxCol = Math.max(...zones.map((z) => z.position.col)) + 1;
    return { rows: maxRow, cols: maxCol };
  }, [grid, zones]);

  return (
    <MatrixProvider
      zones={zones}
      grid={computedGrid}
      dragEndClickDelay={dragEndClickDelay}
    >
      <MatrixCanvasInner
        zones={zones}
        grid={computedGrid}
        onCanvasClick={onCanvasClick}
        renderZone={renderZone}
        className={className}
        style={style}
      >
        {children}
      </MatrixCanvasInner>
    </MatrixProvider>
  );
}

interface MatrixCanvasInnerProps {
  zones: ZoneConfig[];
  grid: GridConfig | null;
  onCanvasClick?: (position: Position, zoneId: string | null) => void;
  renderZone?: (zone: ZoneConfig) => React.ReactNode;
  className: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

function MatrixCanvasInner({
  zones,
  grid,
  onCanvasClick,
  renderZone,
  className,
  style,
  children,
}: MatrixCanvasInnerProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const context = useMatrixContextOptional();

  // キャンバスクリックハンドラ
  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!onCanvasClick) return;

      // ドラッグ終了直後のクリックを無視
      if (context?.dragEndClickDelay && context.dragEndTimeRef?.current) {
        const timeSinceDragEnd = Date.now() - context.dragEndTimeRef.current;
        if (timeSinceDragEnd < context.dragEndClickDelay) {
          return;
        }
      }

      // マーカーやツールチップのクリックは無視
      const target = e.target as HTMLElement;
      if (
        target.closest(".react-matrix-canvas-marker") ||
        target.closest(".react-matrix-canvas-tooltip") ||
        target.closest("button")
      ) {
        return;
      }

      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      const position: Position = {
        x: Math.max(0, Math.min(100, x)),
        y: Math.max(0, Math.min(100, y)),
      };

      const zoneId = context?.getZoneFromPosition(position) ?? null;
      onCanvasClick(position, zoneId);
    },
    [onCanvasClick, context]
  );

  // グリッドスタイル
  const gridStyle: CSSProperties = grid
    ? {
        display: "grid",
        gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
        gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
      }
    : {};

  const canvasStyle: CSSProperties = {
    position: "relative",
    width: "100%",
    height: "100%",
    minHeight: "300px",
    ...gridStyle,
    ...style,
  };

  // ゾーンをグリッド位置でソート
  const sortedZones = useMemo(() => {
    return [...zones].sort((a, b) => {
      if (a.position.row !== b.position.row) {
        return a.position.row - b.position.row;
      }
      return a.position.col - b.position.col;
    });
  }, [zones]);

  // canvasRefをcontextに渡す（MatrixProviderで使用）
  if (context && canvasRef.current) {
    (
      context.canvasRef as React.MutableRefObject<HTMLDivElement | null>
    ).current = canvasRef.current;
  }

  return (
    <div
      ref={canvasRef}
      className={`react-matrix-canvas ${className}`}
      style={canvasStyle}
      onClick={handleCanvasClick}
      role="application"
      aria-label="Matrix Canvas"
    >
      {sortedZones.map((zone) =>
        renderZone ? renderZone(zone) : <Zone key={zone.id} config={zone} />
      )}
      {children}
    </div>
  );
}
