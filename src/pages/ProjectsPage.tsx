import { useHobbits } from "@/features/hobbit";
import { useNovels } from "@/features/novel";
import { ProjectDetail, useProjects } from "@/features/project";
import { Navigate, useNavigate, useParams } from "react-router";

/**
 * ProjectsPage - プロジェクト詳細ページ
 * /projects/:projectId でレンダリング
 * Requirements: 2.2, 2.3
 */
export function ProjectsPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, updateProject, deleteProject } = useProjects();
  const { hobbits } = useHobbits(projectId);
  const { novels } = useNovels(projectId);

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
