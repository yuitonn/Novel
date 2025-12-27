import type { Novel } from "@/types";
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useNovelActions } from "./useNovelActions";

const createMockNovel = (overrides: Partial<Novel> = {}): Novel => ({
  id: crypto.randomUUID(),
  hobbitId: "hobbit-1",
  designId: "design-1",
  label: "学んだ",
  createdAt: Date.now(),
  ...overrides,
});

describe("useNovelActions", () => {
  describe("deleteNovelWithHobbit", () => {
    it("should delete novel and its associated hobbit", () => {
      const novel = createMockNovel({ id: "novel-1", hobbitId: "hobbit-1" });
      const novels = [novel];
      const deleteNovel = vi.fn();
      const deleteHobbit = vi.fn();
      const getNovelById = vi.fn().mockReturnValue(novel);

      const { result } = renderHook(() =>
        useNovelActions({
          novels,
          deleteNovel,
          deleteHobbit,
          getNovelById,
        })
      );

      result.current.deleteNovelWithHobbit("novel-1");

      expect(getNovelById).toHaveBeenCalledWith("novel-1");
      expect(deleteNovel).toHaveBeenCalledWith("novel-1");
      expect(deleteHobbit).toHaveBeenCalledWith("hobbit-1");
    });

    it("should only delete novel if novel not found", () => {
      const novels: Novel[] = [];
      const deleteNovel = vi.fn();
      const deleteHobbit = vi.fn();
      const getNovelById = vi.fn().mockReturnValue(undefined);

      const { result } = renderHook(() =>
        useNovelActions({
          novels,
          deleteNovel,
          deleteHobbit,
          getNovelById,
        })
      );

      result.current.deleteNovelWithHobbit("novel-1");

      expect(deleteNovel).toHaveBeenCalledWith("novel-1");
      expect(deleteHobbit).not.toHaveBeenCalled();
    });
  });

  describe("deleteHobbitWithNovels", () => {
    it("should delete hobbit and all its associated novels", () => {
      const novels = [
        createMockNovel({ id: "novel-1", hobbitId: "hobbit-1" }),
        createMockNovel({ id: "novel-2", hobbitId: "hobbit-1" }),
        createMockNovel({ id: "novel-3", hobbitId: "hobbit-2" }),
      ];
      const deleteNovel = vi.fn();
      const deleteHobbit = vi.fn();
      const getNovelById = vi.fn();

      const { result } = renderHook(() =>
        useNovelActions({
          novels,
          deleteNovel,
          deleteHobbit,
          getNovelById,
        })
      );

      result.current.deleteHobbitWithNovels("hobbit-1");

      // Should delete only novels belonging to hobbit-1
      expect(deleteNovel).toHaveBeenCalledTimes(2);
      expect(deleteNovel).toHaveBeenCalledWith("novel-1");
      expect(deleteNovel).toHaveBeenCalledWith("novel-2");
      expect(deleteNovel).not.toHaveBeenCalledWith("novel-3");

      // Should delete the hobbit
      expect(deleteHobbit).toHaveBeenCalledWith("hobbit-1");
    });

    it("should delete hobbit even if no novels exist", () => {
      const novels: Novel[] = [];
      const deleteNovel = vi.fn();
      const deleteHobbit = vi.fn();
      const getNovelById = vi.fn();

      const { result } = renderHook(() =>
        useNovelActions({
          novels,
          deleteNovel,
          deleteHobbit,
          getNovelById,
        })
      );

      result.current.deleteHobbitWithNovels("hobbit-1");

      expect(deleteNovel).not.toHaveBeenCalled();
      expect(deleteHobbit).toHaveBeenCalledWith("hobbit-1");
    });

    it("should delete hobbit even if hobbit has no novels", () => {
      const novels = [createMockNovel({ id: "novel-1", hobbitId: "hobbit-2" })];
      const deleteNovel = vi.fn();
      const deleteHobbit = vi.fn();
      const getNovelById = vi.fn();

      const { result } = renderHook(() =>
        useNovelActions({
          novels,
          deleteNovel,
          deleteHobbit,
          getNovelById,
        })
      );

      result.current.deleteHobbitWithNovels("hobbit-1");

      expect(deleteNovel).not.toHaveBeenCalled();
      expect(deleteHobbit).toHaveBeenCalledWith("hobbit-1");
    });
  });
});
