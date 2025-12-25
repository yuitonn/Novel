import { useAppStore } from "@/stores/appStore";
import type { Novel } from "@/types";
import { useMemo } from "react";

/**
 * useNovels - Novel管理カスタムフック
 * Requirements: 4.1, 4.2, 4.3, 4.4
 */
export const useNovels = (projectId?: string) => {
  const allNovels = useAppStore((state) => state.novels);
  const allHobbits = useAppStore((state) => state.hobbits);
  const addNovel = useAppStore((state) => state.addNovel);
  const updateNovel = useAppStore((state) => state.updateNovel);
  const deleteNovel = useAppStore((state) => state.deleteNovel);
  const deleteDesignsByHobbitId = useAppStore(
    (state) => state.deleteDesignsByHobbitId
  );

  // projectIdでフィルタリング（hobbit経由）
  const novels = useMemo(() => {
    if (!projectId) return allNovels;

    return allNovels.filter((n) => {
      const hobbit = allHobbits.find((h) => h.id === n.hobbitId);
      return hobbit?.projectId === projectId;
    });
  }, [allNovels, allHobbits, projectId]);

  const createNovel = (novel: Novel) => {
    addNovel(novel);
    // Novelを作成したらDesignを削除
    deleteDesignsByHobbitId(novel.hobbitId);
  };

  const getNovelById = (id: string): Novel | undefined => {
    return allNovels.find((n) => n.id === id);
  };

  return {
    novels,
    allNovels,
    createNovel,
    updateNovel,
    deleteNovel,
    getNovelById,
  };
};
