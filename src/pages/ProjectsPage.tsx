import { ProjectDetail } from "@/features/project";
import { useAppData } from "@/hooks/useAppData";
import { Navigate, useNavigate, useParams } from "react-router";

/**
 * ProjectsPage - プロジェクト詳細ページ
 * /projects/:projectId でレンダリング
 * Requirements: 2.2, 2.3
 */
export function ProjectsPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const {
    projects,
    hobbits,
    novels,
    setProjects,
    setHobbits,
    setDesigns,
    setNovels,
  } = useAppData();

  const project = projects.find((p) => p.id === projectId);

  // プロジェクトが見つからない場合はプロジェクト一覧へリダイレクト
  if (!projectId || !project) {
    return <Navigate to="/projects" replace />;
  }

  const projectHobbits = hobbits.filter((h) => h.projectId === projectId);
  const projectNovels = novels.filter((n) => {
    const hobbit = hobbits.find((h) => h.id === n.hobbitId);
    return hobbit?.projectId === projectId;
  });

  return (
    <ProjectDetail
      project={project}
      hobbits={projectHobbits}
      novels={projectNovels}
      onUpdateProject={(id, updates) => {
        setProjects(
          projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p
          )
        );
      }}
      onDeleteProject={(id) => {
        // プロジェクトに紐づくすべてのデータを削除
        setHobbits(hobbits.filter((h) => h.projectId !== id));
        setDesigns((designs) =>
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
        navigate("/projects");
      }}
    />
  );
}
