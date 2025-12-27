import { designApi } from "@/api/supabaseApi";
import { useSupabaseAuth } from "@/contexts/AuthContext";
import { swrKeys } from "@/lib/swrConfig";
import type { Design } from "@/types";
import { useCallback, useMemo } from "react";
import useSWR from "swr";

/**
 * useDesigns - Design管理カスタムフック（SWR版）
 */
export const useDesigns = (hobbitId?: string) => {
  const { user, session } = useSupabaseAuth();

  const { data, error, isLoading, mutate } = useSWR(
    user && session && hobbitId ? swrKeys.designs(hobbitId) : null,
    () => designApi.fetchByHobbitId(hobbitId!),
    { revalidateOnFocus: false }
  );

  // nullの場合は空配列にフォールバック（useMemoでメモ化）
  const designs = useMemo(() => data ?? [], [data]);

  const createDesign = useCallback(
    async (design: Design) => {
      await mutate(
        async (current) => {
          const success = await designApi.create(design);
          if (!success) return current;
          return [...(current || []), design];
        },
        {
          optimisticData: [...designs, design],
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [designs, mutate]
  );

  const updateDesign = useCallback(
    async (id: string, updates: Partial<Design>) => {
      await mutate(
        async (current) => {
          const success = await designApi.update(id, updates);
          if (!success) return current;
          return current?.map((d) =>
            d.id === id ? { ...d, ...updates, updatedAt: Date.now() } : d
          );
        },
        {
          optimisticData: designs.map((d) =>
            d.id === id ? { ...d, ...updates, updatedAt: Date.now() } : d
          ),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [designs, mutate]
  );

  const deleteDesign = useCallback(
    async (id: string) => {
      await mutate(
        async (current) => {
          const success = await designApi.delete(id);
          if (!success) return current;
          return current?.filter((d) => d.id !== id);
        },
        {
          optimisticData: designs.filter((d) => d.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [designs, mutate]
  );

  const deleteDesignsByHobbitId = useCallback(
    async (targetHobbitId: string) => {
      if (targetHobbitId !== hobbitId) return;

      await mutate(
        async () => {
          await designApi.deleteByHobbitId(targetHobbitId);
          return [];
        },
        {
          optimisticData: [],
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [hobbitId, mutate]
  );

  const getDesignById = useCallback(
    (id: string): Design | undefined => designs.find((d) => d.id === id),
    [designs]
  );

  return {
    designs,
    allDesigns: designs, // 後方互換性のため
    isLoading,
    error,
    createDesign,
    updateDesign,
    deleteDesign,
    deleteDesignsByHobbitId,
    getDesignById,
    refetch: mutate,
  };
};
