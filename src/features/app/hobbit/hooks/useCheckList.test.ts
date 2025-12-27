import type { Hobbit, HobbitCheckItem } from "@/types";
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useCheckList } from "./useCheckList";

const createMockHobbit = (overrides: Partial<Hobbit> = {}): Hobbit => ({
  id: "hobbit-1",
  projectId: "project-1",
  title: "Test Hobbit",
  area: "hold_delete",
  hasDesign: false,
  isLeft: false,
  status: "active",
  checkItems: [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
  ...overrides,
});

const createMockCheckItem = (
  overrides: Partial<HobbitCheckItem> = {}
): HobbitCheckItem => ({
  id: crypto.randomUUID(),
  title: "Test Item",
  completed: false,
  createdAt: Date.now(),
  ...overrides,
});

describe("useCheckList", () => {
  describe("initial state", () => {
    it("should return empty checkItems when hobbit has none", () => {
      const hobbit = createMockHobbit();
      const onUpdateHobbit = vi.fn();
      const onCreateNovel = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({ hobbit, onUpdateHobbit, onCreateNovel })
      );

      expect(result.current.checkItems).toEqual([]);
      expect(result.current.completedCount).toBe(0);
      expect(result.current.totalCount).toBe(0);
      expect(result.current.allCompleted).toBe(false);
    });

    it("should return checkItems from hobbit", () => {
      const items = [
        createMockCheckItem({ title: "Item 1" }),
        createMockCheckItem({ title: "Item 2", completed: true }),
      ];
      const hobbit = createMockHobbit({ checkItems: items });
      const onUpdateHobbit = vi.fn();
      const onCreateNovel = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({ hobbit, onUpdateHobbit, onCreateNovel })
      );

      expect(result.current.checkItems).toHaveLength(2);
      expect(result.current.completedCount).toBe(1);
      expect(result.current.totalCount).toBe(2);
    });
  });

  describe("allCompleted calculation", () => {
    it("should be false when no items exist", () => {
      const hobbit = createMockHobbit({ checkItems: [] });
      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit: vi.fn(),
          onCreateNovel: vi.fn(),
        })
      );

      expect(result.current.allCompleted).toBe(false);
    });

    it("should be false when some items are incomplete", () => {
      const items = [
        createMockCheckItem({ completed: true }),
        createMockCheckItem({ completed: false }),
      ];
      const hobbit = createMockHobbit({ checkItems: items });
      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit: vi.fn(),
          onCreateNovel: vi.fn(),
        })
      );

      expect(result.current.allCompleted).toBe(false);
    });

    it("should be true when all items are completed", () => {
      const items = [
        createMockCheckItem({ completed: true }),
        createMockCheckItem({ completed: true }),
      ];
      const hobbit = createMockHobbit({ checkItems: items });
      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit: vi.fn(),
          onCreateNovel: vi.fn(),
        })
      );

      expect(result.current.allCompleted).toBe(true);
    });
  });

  describe("handleToggleItem", () => {
    it("should toggle item completion status", () => {
      const item = createMockCheckItem({ id: "item-1", completed: false });
      const hobbit = createMockHobbit({ checkItems: [item] });
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.handleToggleItem("item-1");
      });

      expect(onUpdateHobbit).toHaveBeenCalledWith({
        checkItems: [
          expect.objectContaining({ id: "item-1", completed: true }),
        ],
      });
    });
  });

  describe("handleAddItem", () => {
    it("should not add item when title is empty", () => {
      const hobbit = createMockHobbit();
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.setNewItemTitle("");
        result.current.handleAddItem();
      });

      expect(onUpdateHobbit).not.toHaveBeenCalled();
    });

    it("should not add item when title is whitespace only", () => {
      const hobbit = createMockHobbit();
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.setNewItemTitle("   ");
        result.current.handleAddItem();
      });

      expect(onUpdateHobbit).not.toHaveBeenCalled();
    });

    it("should add item with trimmed title", () => {
      const hobbit = createMockHobbit();
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.setNewItemTitle("  New Task  ");
      });

      act(() => {
        result.current.handleAddItem();
      });

      expect(onUpdateHobbit).toHaveBeenCalledWith({
        checkItems: [
          expect.objectContaining({
            title: "New Task",
            completed: false,
          }),
        ],
      });
    });

    it("should clear newItemTitle after adding", () => {
      const hobbit = createMockHobbit();
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.setNewItemTitle("New Task");
      });

      expect(result.current.newItemTitle).toBe("New Task");

      act(() => {
        result.current.handleAddItem();
      });

      expect(result.current.newItemTitle).toBe("");
    });
  });

  describe("handleDeleteItem", () => {
    it("should remove item from list", () => {
      const items = [
        createMockCheckItem({ id: "item-1" }),
        createMockCheckItem({ id: "item-2" }),
      ];
      const hobbit = createMockHobbit({ checkItems: items });
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.handleDeleteItem("item-1");
      });

      expect(onUpdateHobbit).toHaveBeenCalledWith({
        checkItems: [expect.objectContaining({ id: "item-2" })],
      });
    });
  });

  describe("handleComplete for hold_delete area", () => {
    it("should complete hobbit directly without novel modal", () => {
      const items = [createMockCheckItem({ completed: true })];
      const hobbit = createMockHobbit({
        area: "hold_delete",
        checkItems: items,
      });
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.handleComplete();
      });

      expect(onUpdateHobbit).toHaveBeenCalledWith({ status: "completed" });
      expect(result.current.isNovelModalOpen).toBe(false);
    });
  });

  describe("handleComplete for leave_action area", () => {
    it("should open action select modal when status is active", () => {
      const items = [createMockCheckItem({ completed: true })];
      const hobbit = createMockHobbit({
        area: "leave_action",
        status: "active",
        checkItems: items,
      });

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit: vi.fn(),
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.handleComplete();
      });

      expect(result.current.isActionSelectModalOpen).toBe(true);
    });

    it("should open novel modal when status is released", () => {
      const items = [createMockCheckItem({ completed: true })];
      const hobbit = createMockHobbit({
        area: "leave_action",
        status: "released",
        checkItems: items,
      });

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit: vi.fn(),
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.handleComplete();
      });

      expect(result.current.isNovelModalOpen).toBe(true);
    });
  });

  describe("handleActionSelect", () => {
    it("should release hobbit when release is selected", () => {
      const hobbit = createMockHobbit({ area: "leave_action" });
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.handleActionSelect("release");
      });

      expect(onUpdateHobbit).toHaveBeenCalledWith({ status: "released" });
    });

    it("should complete hobbit when delete is selected", () => {
      const hobbit = createMockHobbit({ area: "leave_action" });
      const onUpdateHobbit = vi.fn();

      const { result } = renderHook(() =>
        useCheckList({
          hobbit,
          onUpdateHobbit,
          onCreateNovel: vi.fn(),
        })
      );

      act(() => {
        result.current.handleActionSelect("delete");
      });

      expect(onUpdateHobbit).toHaveBeenCalledWith({ status: "completed" });
    });
  });
});
