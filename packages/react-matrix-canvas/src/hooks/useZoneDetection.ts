import { useCallback } from "react";
import type { GridConfig, Position, ZoneConfig } from "../types";

interface UseZoneDetectionOptions {
  /** ゾーン設定 */
  zones: ZoneConfig[];
  /** グリッド設定 */
  grid: GridConfig | null;
}

interface UseZoneDetectionReturn {
  /** 座標からゾーンIDを取得 */
  getZoneFromPosition: (position: Position) => string | null;
  /** ゾーンのデフォルト位置を取得 */
  getDefaultPosition: (zoneId: string, index?: number) => Position;
}

/**
 * useZoneDetection - ゾーン判定ロジックを提供するhook
 */
export function useZoneDetection({
  zones,
  grid,
}: UseZoneDetectionOptions): UseZoneDetectionReturn {
  /**
   * 座標からゾーンIDを取得
   * ゾーンなしの場合はnullを返す
   */
  const getZoneFromPosition = useCallback(
    (position: Position): string | null => {
      if (!grid || zones.length === 0) {
        return null;
      }

      const { rows, cols } = grid;
      const cellWidth = 100 / cols;
      const cellHeight = 100 / rows;

      // 座標を0-100にクランプ
      const x = Math.max(0, Math.min(100, position.x));
      const y = Math.max(0, Math.min(100, position.y));

      // グリッド位置を計算（境界値は前のセルに含める）
      const col = Math.min(Math.floor(x / cellWidth), cols - 1);
      const row = Math.min(Math.floor(y / cellHeight), rows - 1);

      // 該当するゾーンを検索
      const zone = zones.find(
        (z) => z.position.row === row && z.position.col === col
      );

      return zone?.id ?? null;
    },
    [zones, grid]
  );

  /**
   * ゾーンのデフォルト位置を取得
   * 同じゾーン内に複数のマーカーがある場合、indexでオフセット
   */
  const getDefaultPosition = useCallback(
    (zoneId: string, index: number = 0): Position => {
      if (!grid) {
        // ゾーンなしの場合は中央
        return { x: 50, y: 50 };
      }

      const zone = zones.find((z) => z.id === zoneId);
      if (!zone) {
        return { x: 50, y: 50 };
      }

      const { rows, cols } = grid;
      const cellWidth = 100 / cols;
      const cellHeight = 100 / rows;

      // ゾーンの中央座標
      const centerX = zone.position.col * cellWidth + cellWidth / 2;
      const centerY = zone.position.row * cellHeight + cellHeight / 2;

      // indexに応じてオフセット（重なり回避）
      const offsetX = ((index % 3) - 1) * 8;
      const offsetY = ((Math.floor(index / 3) % 3) - 1) * 8;

      return {
        x: Math.max(0, Math.min(100, centerX + offsetX)),
        y: Math.max(0, Math.min(100, centerY + offsetY)),
      };
    },
    [zones, grid]
  );

  return {
    getZoneFromPosition,
    getDefaultPosition,
  };
}

/**
 * 座標からゾーンIDを取得（純粋関数版）
 * テスト用にエクスポート
 */
export function getZoneFromPositionPure(
  position: Position,
  zones: ZoneConfig[],
  grid: GridConfig | null
): string | null {
  if (!grid || zones.length === 0) {
    return null;
  }

  const { rows, cols } = grid;
  const cellWidth = 100 / cols;
  const cellHeight = 100 / rows;

  const x = Math.max(0, Math.min(100, position.x));
  const y = Math.max(0, Math.min(100, position.y));

  const col = Math.min(Math.floor(x / cellWidth), cols - 1);
  const row = Math.min(Math.floor(y / cellHeight), rows - 1);

  const zone = zones.find(
    (z) => z.position.row === row && z.position.col === col
  );

  return zone?.id ?? null;
}

/**
 * ゾーンのデフォルト位置を取得（純粋関数版）
 * テスト用にエクスポート
 */
export function getDefaultPositionPure(
  zoneId: string,
  zones: ZoneConfig[],
  grid: GridConfig | null,
  index: number = 0
): Position {
  if (!grid) {
    return { x: 50, y: 50 };
  }

  const zone = zones.find((z) => z.id === zoneId);
  if (!zone) {
    return { x: 50, y: 50 };
  }

  const { rows, cols } = grid;
  const cellWidth = 100 / cols;
  const cellHeight = 100 / rows;

  const centerX = zone.position.col * cellWidth + cellWidth / 2;
  const centerY = zone.position.row * cellHeight + cellHeight / 2;

  const offsetX = ((index % 3) - 1) * 8;
  const offsetY = ((Math.floor(index / 3) % 3) - 1) * 8;

  return {
    x: Math.max(0, Math.min(100, centerX + offsetX)),
    y: Math.max(0, Math.min(100, centerY + offsetY)),
  };
}
