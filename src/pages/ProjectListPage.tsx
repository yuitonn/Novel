import { ProjectList } from "@/features/project";
import { useAppData } from "@/hooks/useAppData";
import { useNavigate } from "react-router";

/**
 * ProjectListPage - プロジェクト一覧ページ
 * /projects でレンダリング
 * Requirements: 2.1
 */
export function ProjectListPage() {
  const navigate = useNavigate();
  const {
    projects,
    setProjects,
    hobbits,
    setHobbits,
    designs,
    setDesigns,
    novels,
    setNovels,
  } = useAppData();

  const handleSelectProject = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  const handleUpdateProject = (
    id: string,
    updates: Partial<(typeof projects)[0]>
  ) => {
    setProjects(
      projects.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p
      )
    );
  };

  const handleDeleteProject = (id: string) => {
    setHobbits(hobbits.filter((h) => h.projectId !== id));
    setDesigns(
      designs.filter((d) => {
        const hobbit = hobbits.find((h) => h.id === d.hobbitId);
        return hobbit?.projectId !== id;
      })
    );
    setNovels(
      novels.filter((n) => {
        const hobbit = hobbits.find((h) => h.id === n.hobbitId);
        return hobbit?.projectId !== id;
      })
    );
    setProjects(projects.filter((p) => p.id !== id));
  };

  return (
    <ProjectList
      projects={projects}
      onSelectProject={handleSelectProject}
      onCreateProject={() => {}}
      onUpdateProject={handleUpdateProject}
      onDeleteProject={handleDeleteProject}
      onOpenForm={() => {}}
    />
  );
}
