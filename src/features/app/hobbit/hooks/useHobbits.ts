import { useSupabaseAuth } from "@/lib/auth-context";
import { designApi, hobbitApi } from "@/lib/supabase-helpers";
import { swrKeys } from "@/lib/swr-config";
import type { Design, Hobbit } from "@/types";
import { useCallback } from "react";
import useSWR, { useSWRConfig } from "swr";

/**
 * useHobbits - Hobbit管理カスタムフック（SWR版）
 * Requirements: 4.3, 4.4
 */
export const useHobbits = (projectId?: string) => {
  const { user, session } = useSupabaseAuth();
  const { mutate: globalMutate } = useSWRConfig();

  const { data, error, isLoading, mutate } = useSWR(
    user && session && projectId ? swrKeys.hobbits(projectId) : null,
    () => hobbitApi.fetchByProjectId(projectId!),
    { revalidateOnFocus: false }
  );

  // nullの場合は空配列にフォールバック
  const hobbits = data ?? [];

  const createHobbit = useCallback(
    async (
      hobbit: Hobbit,
      designData?: Array<{ title: string; items: string[] }>
    ) => {
      // 楽観的更新
      await mutate(
        async (current) => {
          const created = await hobbitApi.create(hobbit);
          if (!created) return current;

          // Designも作成
          if (designData?.length) {
            const newDesigns = createDesignsFromData(created.id, designData);
            for (const design of newDesigns) {
              await designApi.create(design);
            }
            // designsキャッシュを無効化
            globalMutate(swrKeys.designs(created.id));
          }

          return [...(current || []), created];
        },
        {
          optimisticData: [...hobbits, hobbit],
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [hobbits, mutate, globalMutate]
  );

  const updateHobbit = useCallback(
    async (id: string, updates: Partial<Hobbit>) => {
      // 楽観的更新
      await mutate(
        async (current) => {
          const success = await hobbitApi.update(id, updates);
          if (!success) return current;
          return current?.map((h) =>
            h.id === id ? { ...h, ...updates, updatedAt: Date.now() } : h
          );
        },
        {
          optimisticData: hobbits.map((h) =>
            h.id === id ? { ...h, ...updates, updatedAt: Date.now() } : h
          ),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [hobbits, mutate]
  );

  const deleteHobbit = useCallback(
    async (id: string) => {
      // 楽観的更新
      await mutate(
        async (current) => {
          const success = await hobbitApi.delete(id);
          if (!success) return current;
          return current?.filter((h) => h.id !== id);
        },
        {
          optimisticData: hobbits.filter((h) => h.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [hobbits, mutate]
  );

  const getHobbitById = useCallback(
    (id: string) => hobbits.find((h) => h.id === id),
    [hobbits]
  );

  return {
    hobbits,
    allHobbits: hobbits, // 後方互換性のため
    isLoading,
    error,
    createHobbit,
    updateHobbit,
    deleteHobbit,
    getHobbitById,
    refetch: mutate,
  };
};

// ============================================
// Helper Functions
// ============================================

function createDesignsFromData(
  hobbitId: string,
  designData: Array<{ title: string; items: string[] }>
): Design[] {
  return designData.map((d) => ({
    id: crypto.randomUUID(),
    hobbitId,
    title: d.title,
    description: undefined,
    items: d.items.map((itemTitle, itemIndex) => ({
      id: crypto.randomUUID(),
      title: itemTitle,
      order: itemIndex,
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    })),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }));
}
