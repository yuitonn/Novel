import { useHobbits } from "@/features/app/hobbit";
import { useNovels } from "@/features/app/novel";
import { Navigate, useNavigate, useParams } from "react-router";
import { ProjectDetail } from "./components/ProjectDetail";
import { useProjects } from "./hooks/useProjects";

/**
 * ProjectFeature - プロジェクト詳細機能のメインコンポーネント
 */
export function ProjectFeature() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, isLoading, updateProject, deleteProject } = useProjects();
  const { hobbits } = useHobbits(projectId);
  const { novels } = useNovels(projectId);

  // ローディング中
  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-500 border-t-transparent" />
      </div>
    );
  }

  const project = projects.find((p) => p.id === projectId);

  // プロジェクトが見つからない場合はプロジェクト一覧へリダイレクト
  if (!projectId || !project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <ProjectDetail
      project={project}
      hobbits={hobbits}
      novels={novels}
      onUpdateProject={updateProject}
      onDeleteProject={(id) => {
        deleteProject(id);
        navigate("/projects");
      }}
    />
  );
}
