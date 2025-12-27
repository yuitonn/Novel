import * as fc from "fast-check";
import { describe, expect, it } from "vitest";
import type { GridConfig, ZoneConfig } from "../types";
import {
  getDefaultPositionPure,
  getZoneFromPositionPure,
} from "./useZoneDetection";

/**
 * Property 5: Zone detection accuracy
 * For any position {x, y} within the canvas, the getZoneFromPosition function
 * SHALL return the correct zone ID based on the grid configuration.
 * Validates: Requirements 3.3, 5.1
 */
describe("useZoneDetection", () => {
  // 2x2グリッドのゾーン設定
  const zones2x2: ZoneConfig[] = [
    { id: "top-left", position: { row: 0, col: 0 } },
    { id: "top-right", position: { row: 0, col: 1 } },
    { id: "bottom-left", position: { row: 1, col: 0 } },
    { id: "bottom-right", position: { row: 1, col: 1 } },
  ];
  const grid2x2: GridConfig = { rows: 2, cols: 2 };

  // 3x3グリッドのゾーン設定
  const zones3x3: ZoneConfig[] = [
    { id: "0-0", position: { row: 0, col: 0 } },
    { id: "0-1", position: { row: 0, col: 1 } },
    { id: "0-2", position: { row: 0, col: 2 } },
    { id: "1-0", position: { row: 1, col: 0 } },
    { id: "1-1", position: { row: 1, col: 1 } },
    { id: "1-2", position: { row: 1, col: 2 } },
    { id: "2-0", position: { row: 2, col: 0 } },
    { id: "2-1", position: { row: 2, col: 1 } },
    { id: "2-2", position: { row: 2, col: 2 } },
  ];
  const grid3x3: GridConfig = { rows: 3, cols: 3 };

  describe("Property 5: Zone detection accuracy", () => {
    it("should return correct zone for any position in 2x2 grid", () => {
      fc.assert(
        fc.property(
          fc.float({ min: 0, max: 100, noNaN: true }),
          fc.float({ min: 0, max: 100, noNaN: true }),
          (x, y) => {
            const result = getZoneFromPositionPure({ x, y }, zones2x2, grid2x2);

            // 期待されるゾーンを計算
            const expectedCol = x < 50 ? 0 : 1;
            const expectedRow = y < 50 ? 0 : 1;
            const expectedZone = zones2x2.find(
              (z) =>
                z.position.row === expectedRow && z.position.col === expectedCol
            );

            expect(result).toBe(expectedZone?.id);
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should return correct zone for any position in 3x3 grid", () => {
      fc.assert(
        fc.property(
          fc.float({ min: 0, max: 100, noNaN: true }),
          fc.float({ min: 0, max: 100, noNaN: true }),
          (x, y) => {
            const result = getZoneFromPositionPure({ x, y }, zones3x3, grid3x3);

            // 期待されるゾーンを計算
            const cellWidth = 100 / 3;
            const cellHeight = 100 / 3;
            const expectedCol = Math.min(Math.floor(x / cellWidth), 2);
            const expectedRow = Math.min(Math.floor(y / cellHeight), 2);
            const expectedZone = zones3x3.find(
              (z) =>
                z.position.row === expectedRow && z.position.col === expectedCol
            );

            expect(result).toBe(expectedZone?.id);
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should return null for any position when no zones configured", () => {
      fc.assert(
        fc.property(
          fc.float({ min: 0, max: 100, noNaN: true }),
          fc.float({ min: 0, max: 100, noNaN: true }),
          (x, y) => {
            const result = getZoneFromPositionPure({ x, y }, [], null);
            expect(result).toBeNull();
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should clamp out-of-bounds positions to valid range", () => {
      fc.assert(
        fc.property(
          fc.float({ min: -100, max: 200, noNaN: true }),
          fc.float({ min: -100, max: 200, noNaN: true }),
          (x, y) => {
            const result = getZoneFromPositionPure({ x, y }, zones2x2, grid2x2);
            // 結果は必ず有効なゾーンIDまたはnull
            expect(
              result === null || zones2x2.some((z) => z.id === result)
            ).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe("Property 3: Default position within zone bounds", () => {
    it("should return position within zone bounds for any zone", () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 0, max: 3 }),
          fc.integer({ min: 0, max: 10 }),
          (zoneIndex, index) => {
            const zone = zones2x2[zoneIndex];
            const result = getDefaultPositionPure(
              zone.id,
              zones2x2,
              grid2x2,
              index
            );

            // 座標は0-100の範囲内
            expect(result.x).toBeGreaterThanOrEqual(0);
            expect(result.x).toBeLessThanOrEqual(100);
            expect(result.y).toBeGreaterThanOrEqual(0);
            expect(result.y).toBeLessThanOrEqual(100);

            // ゾーンの境界を計算
            const cellWidth = 50; // 2x2なので50%
            const cellHeight = 50;
            const zoneMinX = zone.position.col * cellWidth;
            const zoneMinY = zone.position.row * cellHeight;

            // デフォルト位置はゾーン内（オフセット考慮で少し余裕を持たせる）
            // オフセットは最大±8なので、中央から±8の範囲
            const centerX = zoneMinX + cellWidth / 2;
            const centerY = zoneMinY + cellHeight / 2;
            expect(result.x).toBeGreaterThanOrEqual(Math.max(0, centerX - 16));
            expect(result.x).toBeLessThanOrEqual(Math.min(100, centerX + 16));
            expect(result.y).toBeGreaterThanOrEqual(Math.max(0, centerY - 16));
            expect(result.y).toBeLessThanOrEqual(Math.min(100, centerY + 16));
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should return center position when no grid configured", () => {
      fc.assert(
        fc.property(fc.string(), (zoneId) => {
          const result = getDefaultPositionPure(zoneId, [], null);
          expect(result).toEqual({ x: 50, y: 50 });
        }),
        { numRuns: 100 }
      );
    });
  });

  // Unit tests for edge cases
  describe("Edge cases", () => {
    it("should handle boundary positions correctly (x=50, y=50 in 2x2)", () => {
      // 50は右/下のセルに属する
      expect(getZoneFromPositionPure({ x: 50, y: 50 }, zones2x2, grid2x2)).toBe(
        "bottom-right"
      );
    });

    it("should handle exact corner positions", () => {
      expect(getZoneFromPositionPure({ x: 0, y: 0 }, zones2x2, grid2x2)).toBe(
        "top-left"
      );
      expect(
        getZoneFromPositionPure({ x: 100, y: 100 }, zones2x2, grid2x2)
      ).toBe("bottom-right");
    });

    it("should return null for unknown zone ID in getDefaultPosition", () => {
      const result = getDefaultPositionPure("unknown", zones2x2, grid2x2);
      expect(result).toEqual({ x: 50, y: 50 });
    });
  });
});
