import type { Hobbit } from "@/types";
import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useHobbitPosition } from "./useHobbitPosition";

const createMockHobbit = (overrides: Partial<Hobbit> = {}): Hobbit => ({
  id: crypto.randomUUID(),
  projectId: "project-1",
  title: "Test Hobbit",
  area: "design",
  hasDesign: false,
  isLeft: false,
  status: "active",
  createdAt: Date.now(),
  updatedAt: Date.now(),
  ...overrides,
});

describe("useHobbitPosition", () => {
  describe("activeHobbits filtering", () => {
    it("should include active hobbits", () => {
      const hobbits = [createMockHobbit({ status: "active" })];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      expect(result.current.activeHobbits).toHaveLength(1);
    });

    it("should include released hobbits", () => {
      const hobbits = [createMockHobbit({ status: "released" })];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      expect(result.current.activeHobbits).toHaveLength(1);
    });

    it("should exclude completed hobbits", () => {
      const hobbits = [createMockHobbit({ status: "completed" })];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      expect(result.current.activeHobbits).toHaveLength(0);
    });

    it("should exclude deleted hobbits", () => {
      const hobbits = [createMockHobbit({ status: "deleted" })];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      expect(result.current.activeHobbits).toHaveLength(0);
    });

    it("should filter mixed status hobbits correctly", () => {
      const hobbits = [
        createMockHobbit({ id: "1", status: "active" }),
        createMockHobbit({ id: "2", status: "completed" }),
        createMockHobbit({ id: "3", status: "released" }),
        createMockHobbit({ id: "4", status: "deleted" }),
      ];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      expect(result.current.activeHobbits).toHaveLength(2);
      expect(result.current.activeHobbits.map((h) => h.id)).toEqual(["1", "3"]);
    });
  });

  describe("getPositionForHobbit", () => {
    it("should return existing position if hobbit has one", () => {
      const position = { x: 30, y: 40 };
      const hobbit = createMockHobbit({ position });
      const hobbits = [hobbit];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      const pos = result.current.getPositionForHobbit(hobbit, 0);
      expect(pos).toEqual(position);
    });

    it("should calculate default position for design area", () => {
      const hobbit = createMockHobbit({ area: "design", position: undefined });
      const hobbits = [hobbit];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      const pos = result.current.getPositionForHobbit(hobbit, 0);
      // design area base position is { x: 25, y: 25 }
      expect(pos.x).toBeCloseTo(25, 0);
      expect(pos.y).toBeDefined();
    });

    it("should calculate default position for action area", () => {
      const hobbit = createMockHobbit({ area: "action", position: undefined });
      const hobbits = [hobbit];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      const pos = result.current.getPositionForHobbit(hobbit, 0);
      // action area base position is { x: 75, y: 25 }
      expect(pos.x).toBeCloseTo(75, 0);
      expect(pos.y).toBeDefined();
    });

    it("should calculate default position for hold_delete area", () => {
      const hobbit = createMockHobbit({
        area: "hold_delete",
        position: undefined,
      });
      const hobbits = [hobbit];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      const pos = result.current.getPositionForHobbit(hobbit, 0);
      // hold_delete area base position is { x: 25, y: 75 }
      expect(pos.x).toBeCloseTo(25, 0);
      expect(pos.y).toBeDefined();
    });

    it("should calculate default position for leave_action area", () => {
      const hobbit = createMockHobbit({
        area: "leave_action",
        position: undefined,
      });
      const hobbits = [hobbit];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      const pos = result.current.getPositionForHobbit(hobbit, 0);
      // leave_action area base position is { x: 75, y: 75 }
      expect(pos.x).toBeCloseTo(75, 0);
      expect(pos.y).toBeDefined();
    });

    it("should offset positions for multiple hobbits in same area", () => {
      const hobbit1 = createMockHobbit({
        id: "1",
        area: "design",
        position: undefined,
      });
      const hobbit2 = createMockHobbit({
        id: "2",
        area: "design",
        position: undefined,
      });
      const hobbits = [hobbit1, hobbit2];

      const { result } = renderHook(() => useHobbitPosition(hobbits));

      const pos1 = result.current.getPositionForHobbit(hobbit1, 0);
      const pos2 = result.current.getPositionForHobbit(hobbit2, 1);

      // Positions should be different due to offset
      expect(pos1.x).not.toBe(pos2.x);
    });
  });
});
