import { useSupabaseAuth } from "@/lib/auth-context";
import { designApi, novelApi } from "@/lib/supabase-helpers";
import { swrKeys } from "@/lib/swr-config";
import type { Novel } from "@/types";
import { useCallback, useMemo } from "react";
import useSWR, { useSWRConfig } from "swr";
import { useHobbits } from "../../hobbit/hooks/useHobbits";

/**
 * useNovels - Novel管理カスタムフック（SWR版）
 * Requirements: 4.7, 4.8
 */
export const useNovels = (projectId?: string) => {
  const { user, session } = useSupabaseAuth();
  const { hobbits } = useHobbits(projectId);
  const { mutate: globalMutate } = useSWRConfig();

  // hobbitIdsを取得
  const hobbitIds = useMemo(() => hobbits.map((h) => h.id), [hobbits]);

  const { data, error, isLoading, mutate } = useSWR(
    user && session && projectId && hobbitIds.length > 0
      ? swrKeys.novels(hobbitIds)
      : null,
    () => novelApi.fetchByHobbitIds(hobbitIds),
    { revalidateOnFocus: false }
  );

  // nullの場合は空配列にフォールバック
  const novels = data ?? [];

  const createNovel = useCallback(
    async (novel: Novel) => {
      // 楽観的更新
      await mutate(
        async (current) => {
          const success = await novelApi.create(novel);
          if (!success) return current;

          // Supabaseからdesignsも削除
          await designApi.deleteByHobbitId(novel.hobbitId);
          // designsキャッシュを無効化
          globalMutate(swrKeys.designs(novel.hobbitId));

          return [...(current || []), novel];
        },
        {
          optimisticData: [...novels, novel],
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [novels, mutate, globalMutate]
  );

  const updateNovel = useCallback(
    async (id: string, updates: Partial<Novel>) => {
      // 楽観的更新
      await mutate(
        async (current) => {
          const success = await novelApi.update(id, updates);
          if (!success) return current;
          return current?.map((n) =>
            n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n
          );
        },
        {
          optimisticData: novels.map((n) =>
            n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n
          ),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [novels, mutate]
  );

  const deleteNovel = useCallback(
    async (id: string) => {
      // 楽観的更新
      await mutate(
        async (current) => {
          const success = await novelApi.delete(id);
          if (!success) return current;
          return current?.filter((n) => n.id !== id);
        },
        {
          optimisticData: novels.filter((n) => n.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [novels, mutate]
  );

  const getNovelById = useCallback(
    (id: string): Novel | undefined => novels.find((n) => n.id === id),
    [novels]
  );

  return {
    novels,
    allNovels: novels, // 後方互換性のため
    isLoading,
    error,
    createNovel,
    updateNovel,
    deleteNovel,
    getNovelById,
    refetch: mutate,
  };
};
