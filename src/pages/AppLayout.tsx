import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { useHobbits } from "@/features/hobbit";
import { ProjectForm, useProjects } from "@/features/project";
import { useState } from "react";
import { Outlet, useLocation, useParams } from "react-router";

/**
 * URLパスからcurrentViewを判定
 */
function useCurrentView():
  | "project"
  | "hobbit"
  | "design"
  | "novel"
  | "settings" {
  const location = useLocation();
  const path = location.pathname;

  if (path.includes("/settings")) return "settings";
  if (path.includes("/novels")) return "novel";
  if (path.includes("/hobbits")) return "hobbit";
  if (path.includes("/designs")) return "design";
  return "project";
}

/**
 * AppLayout - 共通レイアウトコンポーネント
 * Sidebar, Header, Outletを配置
 * データ状態はZustandストアで管理
 * Requirements: 1.1, 1.2, 9.1
 */
export function AppLayout() {
  const { projectId } = useParams();
  const currentView = useCurrentView();
  const [showProjectForm, setShowProjectForm] = useState(false);

  // Zustandストアからデータを取得
  const { projects, createProject, getProjectById } = useProjects();
  const { getHobbitById } = useHobbits();

  const selectedProject = getProjectById(projectId || "");
  const selectedHobbit = projectId ? getHobbitById(projectId) : undefined;

  const handleCreateProject = (data: { name: string; do: string }) => {
    createProject(data);
    setShowProjectForm(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Sidebar projects={projects} selectedProjectId={projectId || null} />

      <div className="relative z-20 flex flex-1 flex-col overflow-auto">
        <Header
          currentView={currentView}
          selectedProject={selectedProject}
          selectedHobbit={selectedHobbit}
          onAddClick={
            currentView === "project"
              ? () => setShowProjectForm(true)
              : undefined
          }
        />

        <main className="flex-1">
          <Outlet />
        </main>
      </div>

      {showProjectForm && (
        <ProjectForm
          onSubmit={handleCreateProject}
          onCancel={() => setShowProjectForm(false)}
        />
      )}
    </div>
  );
}
