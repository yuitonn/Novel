import { useCallback } from "react";
import type { AreaConfig, GridConfig, Position } from "../types";

interface UseAreaDetectionOptions {
  /** エリア設定 */
  areas: AreaConfig[];
  /** グリッド設定 */
  grid: GridConfig | null;
}

interface UseAreaDetectionReturn {
  /** 座標からエリアIDを取得 */
  getAreaFromPosition: (position: Position) => string | null;
  /** エリアのデフォルト位置を取得 */
  getDefaultPosition: (areaId: string, index?: number) => Position;
}

/**
 * useAreaDetection - エリア判定ロジックを提供するhook
 */
export function useAreaDetection({
  areas,
  grid,
}: UseAreaDetectionOptions): UseAreaDetectionReturn {
  /**
   * 座標からエリアIDを取得
   * エリアなしの場合はnullを返す
   */
  const getAreaFromPosition = useCallback(
    (position: Position): string | null => {
      if (!grid || areas.length === 0) {
        return null;
      }

      const { rows, cols } = grid;
      const cellWidth = 100 / cols;
      const cellHeight = 100 / rows;

      const x = Math.max(0, Math.min(100, position.x));
      const y = Math.max(0, Math.min(100, position.y));

      const col = Math.min(Math.floor(x / cellWidth), cols - 1);
      const row = Math.min(Math.floor(y / cellHeight), rows - 1);

      const area = areas.find(
        (a) => a.position.row === row && a.position.col === col
      );

      return area?.id ?? null;
    },
    [areas, grid]
  );

  /**
   * エリアのデフォルト位置を取得
   */
  const getDefaultPosition = useCallback(
    (areaId: string, index: number = 0): Position => {
      if (!grid) {
        return { x: 50, y: 50 };
      }

      const area = areas.find((a) => a.id === areaId);
      if (!area) {
        return { x: 50, y: 50 };
      }

      const { rows, cols } = grid;
      const cellWidth = 100 / cols;
      const cellHeight = 100 / rows;

      const centerX = area.position.col * cellWidth + cellWidth / 2;
      const centerY = area.position.row * cellHeight + cellHeight / 2;

      const offsetX = ((index % 3) - 1) * 8;
      const offsetY = ((Math.floor(index / 3) % 3) - 1) * 8;

      return {
        x: Math.max(0, Math.min(100, centerX + offsetX)),
        y: Math.max(0, Math.min(100, centerY + offsetY)),
      };
    },
    [areas, grid]
  );

  return {
    getAreaFromPosition,
    getDefaultPosition,
  };
}

/**
 * 座標からエリアIDを取得（純粋関数版）
 */
export function getAreaFromPositionPure(
  position: Position,
  areas: AreaConfig[],
  grid: GridConfig | null
): string | null {
  if (!grid || areas.length === 0) {
    return null;
  }

  const { rows, cols } = grid;
  const cellWidth = 100 / cols;
  const cellHeight = 100 / rows;

  const x = Math.max(0, Math.min(100, position.x));
  const y = Math.max(0, Math.min(100, position.y));

  const col = Math.min(Math.floor(x / cellWidth), cols - 1);
  const row = Math.min(Math.floor(y / cellHeight), rows - 1);

  const area = areas.find(
    (a) => a.position.row === row && a.position.col === col
  );

  return area?.id ?? null;
}

/**
 * エリアのデフォルト位置を取得（純粋関数版）
 */
export function getDefaultPositionPure(
  areaId: string,
  areas: AreaConfig[],
  grid: GridConfig | null,
  index: number = 0
): Position {
  if (!grid) {
    return { x: 50, y: 50 };
  }

  const area = areas.find((a) => a.id === areaId);
  if (!area) {
    return { x: 50, y: 50 };
  }

  const { rows, cols } = grid;
  const cellWidth = 100 / cols;
  const cellHeight = 100 / rows;

  const centerX = area.position.col * cellWidth + cellWidth / 2;
  const centerY = area.position.row * cellHeight + cellHeight / 2;

  const offsetX = ((index % 3) - 1) * 8;
  const offsetY = ((Math.floor(index / 3) % 3) - 1) * 8;

  return {
    x: Math.max(0, Math.min(100, centerX + offsetX)),
    y: Math.max(0, Math.min(100, centerY + offsetY)),
  };
}
