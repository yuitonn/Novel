import type { CSSProperties } from "react";
import { useCallback, useMemo, useRef } from "react";
import {
  MatrixProvider,
  useMatrixContextOptional,
} from "../context/MatrixContext";
import type {
  AreaConfig,
  GridConfig,
  MatrixCanvasProps,
  Position,
} from "../types";
import { Area } from "./Area";

/**
 * MatrixCanvas - マトリクスキャンバスのメインコンポーネント
 */
export function MatrixCanvas({
  areas = [],
  grid,
  onCanvasClick,
  dragEndClickDelay = 0,
  renderArea,
  className = "",
  style,
  children,
}: MatrixCanvasProps) {
  // グリッド設定の自動計算
  const computedGrid = useMemo<GridConfig | null>(() => {
    if (grid) return grid;
    if (areas.length === 0) return null;

    // エリアから最大行・列を計算
    const maxRow = Math.max(...areas.map((a) => a.position.row)) + 1;
    const maxCol = Math.max(...areas.map((a) => a.position.col)) + 1;
    return { rows: maxRow, cols: maxCol };
  }, [grid, areas]);

  return (
    <MatrixProvider
      areas={areas}
      grid={computedGrid}
      dragEndClickDelay={dragEndClickDelay}
    >
      <MatrixCanvasInner
        areas={areas}
        grid={computedGrid}
        onCanvasClick={onCanvasClick}
        renderArea={renderArea}
        className={className}
        style={style}
      >
        {children}
      </MatrixCanvasInner>
    </MatrixProvider>
  );
}

interface MatrixCanvasInnerProps {
  areas: AreaConfig[];
  grid: GridConfig | null;
  onCanvasClick?: (position: Position, areaId: string | null) => void;
  renderArea?: (area: AreaConfig) => React.ReactNode;
  className: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

function MatrixCanvasInner({
  areas,
  grid,
  onCanvasClick,
  renderArea,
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

      const areaId = context?.getAreaFromPosition(position) ?? null;
      onCanvasClick(position, areaId);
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
    ...gridStyle,
    ...style,
  };

  // エリアをグリッド位置でソート
  const sortedAreas = useMemo(() => {
    return [...areas].sort((a, b) => {
      if (a.position.row !== b.position.row) {
        return a.position.row - b.position.row;
      }
      return a.position.col - b.position.col;
    });
  }, [areas]);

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
      {sortedAreas.map((area) =>
        renderArea ? renderArea(area) : <Area key={area.id} config={area} />
      )}
      {children}
    </div>
  );
}
