import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { calculateAreaFromPosition, getHobbitDotColor } from "./domain";

/**
 * Feature: hobbit-refactoring
 * Property tests for domain functions
 */
describe("hobbit domain", () => {
  /**
   * Property 1: Position to Area Mapping
   * For any position (x, y) where 0 ≤ x ≤ 100 and 0 ≤ y ≤ 100,
   * calculateAreaFromPosition SHALL return the correct area based on quadrant boundaries.
   * Validates: Requirements 1.2
   */
  describe("calculateAreaFromPosition", () => {
    it("Property 1: should map position to correct area based on quadrant boundaries", () => {
      fc.assert(
        fc.property(
          fc.float({ min: 0, max: 100, noNaN: true }),
          fc.float({ min: 0, max: 100, noNaN: true }),
          (x, y) => {
            const area = calculateAreaFromPosition(x, y);

            // Verify correct area based on quadrant
            if (x < 50 && y < 50) {
              expect(area).toBe("design");
            } else if (x >= 50 && y < 50) {
              expect(area).toBe("action");
            } else if (x < 50 && y >= 50) {
              expect(area).toBe("hold_delete");
            } else {
              expect(area).toBe("leave_action");
            }
          }
        ),
        { numRuns: 100 }
      );
    });

    // Edge cases
    it("should handle boundary at x=50", () => {
      expect(calculateAreaFromPosition(50, 25)).toBe("action");
      expect(calculateAreaFromPosition(50, 75)).toBe("leave_action");
    });

    it("should handle boundary at y=50", () => {
      expect(calculateAreaFromPosition(25, 50)).toBe("hold_delete");
      expect(calculateAreaFromPosition(75, 50)).toBe("leave_action");
    });

    it("should handle corner at (50, 50)", () => {
      expect(calculateAreaFromPosition(50, 50)).toBe("leave_action");
    });
  });

  /**
   * Property 4: Dot Color Determinism
   * For any valid combination of area and status, getHobbitDotColor SHALL return a consistent color string.
   * Validates: Requirements 4.2
   */
  describe("getHobbitDotColor", () => {
    const areas = ["design", "action", "hold_delete", "leave_action"] as const;
    const statuses = ["active", "completed", "deleted", "released"] as const;

    it("Property 4: should return valid hex color for all area/status combinations", () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...areas),
          fc.constantFrom(...statuses),
          (area, status) => {
            const color = getHobbitDotColor(area, status);

            // Should be a valid hex color
            expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/);
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should return gray for released status regardless of area", () => {
      for (const area of areas) {
        expect(getHobbitDotColor(area, "released")).toBe("#9E9E9E");
      }
    });

    it("should return area-specific color for non-released status", () => {
      expect(getHobbitDotColor("design", "active")).toBe("#C2185B");
      expect(getHobbitDotColor("action", "active")).toBe("#1976D2");
      expect(getHobbitDotColor("hold_delete", "active")).toBe("#7B1FA2");
      expect(getHobbitDotColor("leave_action", "active")).toBe("#F57C00");
    });
  });
});
