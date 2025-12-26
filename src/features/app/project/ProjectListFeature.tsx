import { useNavigate } from "react-router";
import { ProjectCard } from "./components/ProjectCard";
import { useProjects } from "./hooks/useProjects";

const COLORS = [
  { bg: "#E3F2FD", border: "#90CAF9" },
  { bg: "#FCE4EC", border: "#F48FB1" },
  { bg: "#E8F5E9", border: "#A5D6A7" },
  { bg: "#FFF9C4", border: "#FFF59D" },
  { bg: "#F3E5F5", border: "#CE93D8" },
  { bg: "#FFE0B2", border: "#FFCC80" },
];

/**
 * ProjectListFeature - プロジェクト一覧機能のメインコンポーネント
 */
export function ProjectListFeature() {
  const navigate = useNavigate();
  const { projects, updateProject, deleteProject } = useProjects();

  const handleSelectProject = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <div className="p-10">
      <div className="mx-auto max-w-6xl">
        <div className="relative h-[100vh] rounded-3xl border border-white/60 bg-white/90 p-20 shadow-xl backdrop-blur-sm">
          {/* Logo watermark */}
          <div className="absolute bottom-4 right-12">
            <div className="rounded-full border border-gray-200/50 bg-white/80 px-6 py-3 shadow-sm backdrop-blur-sm">
              <span className="text-sm tracking-wider text-gray-400">
                forDo
              </span>
            </div>
          </div>

          {/* Project Cards */}
          <div className="space-y-10">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                color={COLORS[index % COLORS.length]}
                onSelect={() => handleSelectProject(project.id)}
                onUpdate={(updates) => updateProject(project.id, updates)}
                onDelete={() => deleteProject(project.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 後方互換性のためのエイリアス
export { ProjectListFeature as ProjectList };
