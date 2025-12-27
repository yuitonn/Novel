import type { Novel } from "@/types";
import { useCallback } from "react";

interface UseNovelActionsProps {
  novels: Novel[];
  deleteNovel: (id: string) => void;
  deleteHobbit: (id: string) => void;
  getNovelById: (id: string) => Novel | undefined;
}

/**
 * useNovelActions - Novel削除時のHobbit連動削除ロジック
 */
export function useNovelActions({
  novels,
  deleteNovel,
  deleteHobbit,
  getNovelById,
}: UseNovelActionsProps) {
  /**
   * Novelを削除し、関連するHobbitも削除
   */
  const deleteNovelWithHobbit = useCallback(
    (novelId: string) => {
      const novelToDelete = getNovelById(novelId);
      deleteNovel(novelId);

      if (novelToDelete) {
        deleteHobbit(novelToDelete.hobbitId);
      }
    },
    [deleteNovel, deleteHobbit, getNovelById]
  );

  /**
   * Hobbitを削除し、関連するNovelも全て削除
   */
  const deleteHobbitWithNovels = useCallback(
    (hobbitId: string) => {
      const hobbitNovels = novels.filter((n) => n.hobbitId === hobbitId);
      for (const novel of hobbitNovels) {
        deleteNovel(novel.id);
      }
      deleteHobbit(hobbitId);
    },
    [novels, deleteNovel, deleteHobbit]
  );

  return {
    deleteNovelWithHobbit,
    deleteHobbitWithNovels,
  };
}
