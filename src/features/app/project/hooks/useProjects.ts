import { useAppStore } from "@/stores/appStore";
import type { Project } from "@/types";

/**
 * useProjects - プロジェクト管理カスタムフック
 * Requirements: 1.1, 1.2, 1.3
 */
export const useProjects = () => {
  const projects = useAppStore((state) => state.projects);
  const addProject = useAppStore((state) => state.addProject);
  const updateProject = useAppStore((state) => state.updateProject);
  const deleteProject = useAppStore((state) => state.deleteProject);

  const createProject = (data: { name: string; do: string }): Project => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: data.name,
      do: data.do,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    addProject(newProject);
    return newProject;
  };

  const getProjectById = (id: string): Project | undefined => {
    return projects.find((p) => p.id === id);
  };

  return {
    projects,
    createProject,
    updateProject,
    deleteProject,
    getProjectById,
  };
};
