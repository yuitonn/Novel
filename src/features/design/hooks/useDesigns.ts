import { useAppStore } from "@/stores/appStore";
import type { Design } from "@/types";
import { useMemo } from "react";

/**
 * useDesigns - Design管理カスタムフック
 * Requirements: 3.1, 3.2, 3.3, 3.4
 */
export const useDesigns = (hobbitId?: string) => {
  const allDesigns = useAppStore((state) => state.designs);
  const addDesign = useAppStore((state) => state.addDesign);
  const updateDesign = useAppStore((state) => state.updateDesign);
  const deleteDesign = useAppStore((state) => state.deleteDesign);
  const deleteDesignsByHobbitId = useAppStore(
    (state) => state.deleteDesignsByHobbitId
  );

  // hobbitIdでフィルタリング
  const designs = useMemo(() => {
    return hobbitId
      ? allDesigns.filter((d) => d.hobbitId === hobbitId)
      : allDesigns;
  }, [allDesigns, hobbitId]);

  const createDesign = (design: Design) => {
    addDesign(design);
  };

  const getDesignById = (id: string): Design | undefined => {
    return allDesigns.find((d) => d.id === id);
  };

  return {
    designs,
    allDesigns,
    createDesign,
    updateDesign,
    deleteDesign,
    deleteDesignsByHobbitId,
    getDesignById,
  };
};
