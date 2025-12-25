import { ProjectList, useProjects } from "@/features/project";
import { useNavigate } from "react-router";

/**
 * ProjectListPage - プロジェクト一覧ページ
 * /projects でレンダリング
 * Requirements: 2.1
 */
export function ProjectListPage() {
  const navigate = useNavigate();
  const { projects, updateProject, deleteProject } = useProjects();

  const handleSelectProject = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <ProjectList
      projects={projects}
      onSelectProject={handleSelectProject}
      onCreateProject={() => {}}
      onUpdateProject={updateProject}
      onDeleteProject={deleteProject}
      onOpenForm={() => {}}
    />
  );
}
