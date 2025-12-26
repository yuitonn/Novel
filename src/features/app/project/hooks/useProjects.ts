import { useSupabaseAuth } from "@/lib/auth-context";
import { projectApi } from "@/lib/supabase-helpers";
import { swrKeys } from "@/lib/swr-config";
import type { Project } from "@/types";
import { useCallback } from "react";
import { toast } from "sonner";
import useSWR from "swr";

/**
 * useProjects - プロジェクト管理カスタムフック（SWR版）
 * Requirements: 4.1, 4.2
 */
export const useProjects = () => {
  const { user, session } = useSupabaseAuth();

  const { data, error, isLoading, mutate } = useSWR(
    user && session ? swrKeys.projects(user.id) : null,
    () => projectApi.fetchByUserId(user!.id),
    { revalidateOnFocus: false }
  );

  // nullの場合は空配列にフォールバック
  const projects = data ?? [];

  const createProject = useCallback(
    async (data: { name: string; do: string }): Promise<Project | null> => {
      if (!user) return null;

      const tempProject: Project = {
        id: crypto.randomUUID(),
        name: data.name,
        do: data.do,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      // 楽観的更新
      await mutate(
        async (current) => {
          const created = await projectApi.create(user.id, data);
          if (!created) {
            toast.error("プロジェクトの作成に失敗しました");
            return current;
          }
          return [...(current || []), created];
        },
        {
          optimisticData: [...projects, tempProject],
          rollbackOnError: true,
          revalidate: false,
        }
      );

      return tempProject;
    },
    [user, projects, mutate]
  );

  const updateProject = useCallback(
    async (id: string, updates: Partial<Project>) => {
      const previousProject = projects.find((p) => p.id === id);
      if (!previousProject) return;

      // 楽観的更新
      await mutate(
        async (current) => {
          const success = await projectApi.update(id, updates);
          if (!success) return current;
          return current?.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p
          );
        },
        {
          optimisticData: projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p
          ),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [projects, mutate]
  );

  const deleteProject = useCallback(
    async (id: string) => {
      // 楽観的更新
      await mutate(
        async (current) => {
          const success = await projectApi.delete(id);
          if (!success) return current;
          return current?.filter((p) => p.id !== id);
        },
        {
          optimisticData: projects.filter((p) => p.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      );
    },
    [projects, mutate]
  );

  const getProjectById = useCallback(
    (id: string): Project | undefined => projects.find((p) => p.id === id),
    [projects]
  );

  return {
    projects,
    isLoading,
    error,
    createProject,
    updateProject,
    deleteProject,
    getProjectById,
    refetch: mutate,
  };
};
