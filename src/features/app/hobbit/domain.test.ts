import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { getHobbitDotColor } from "./domain";

/**
 * Feature: hobbit-refactoring
 * Property tests for domain functions
 */
describe("hobbit domain", () => {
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
