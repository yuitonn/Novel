import { useAppStore } from "@/stores/appStore";
import type { Design, Hobbit } from "@/types";
import { useMemo } from "react";

/**
 * useHobbits - Hobbit管理カスタムフック
 * Requirements: 2.1, 2.2, 2.3, 2.4
 */
export const useHobbits = (projectId?: string) => {
  const allHobbits = useAppStore((state) => state.hobbits);
  const addHobbit = useAppStore((state) => state.addHobbit);
  const updateHobbit = useAppStore((state) => state.updateHobbit);
  const deleteHobbit = useAppStore((state) => state.deleteHobbit);
  const addDesigns = useAppStore((state) => state.addDesigns);

  // projectIdでフィルタリング
  const hobbits = useMemo(() => {
    return projectId
      ? allHobbits.filter((h) => h.projectId === projectId)
      : allHobbits;
  }, [allHobbits, projectId]);

  const createHobbit = (
    hobbit: Hobbit,
    designData?: Array<{ title: string; items: string[] }>
  ) => {
    addHobbit(hobbit);

    if (designData && designData.length > 0) {
      const newDesigns: Design[] = designData.map((d, index) => ({
        id: `${hobbit.id}-design-${index}`,
        hobbitId: hobbit.id,
        title: d.title,
        description: undefined,
        items: d.items.map((itemTitle, itemIndex) => ({
          id: `${hobbit.id}-design-${index}-item-${itemIndex}`,
          title: itemTitle,
          order: itemIndex,
          completed: false,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        })),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }));
      addDesigns(newDesigns);
    }
  };

  const getHobbitById = (id: string): Hobbit | undefined => {
    return allHobbits.find((h) => h.id === id);
  };

  return {
    hobbits,
    allHobbits,
    createHobbit,
    updateHobbit,
    deleteHobbit,
    getHobbitById,
  };
};
