import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { ProjectForm, useProjects } from "@/features/app/project";
import { useTheme } from "@/hooks/useTheme";
import { useMemo, useState } from "react";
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

  return useMemo(() => {
    if (path.includes("/settings")) return "settings";
    if (path.includes("/novels")) return "novel";
    if (path.includes("/hobbits")) return "hobbit";
    if (path.includes("/designs")) return "design";
    return "project";
  }, [path]);
}

/**
 * AppLayout - アプリケーション用共通レイアウト
 * Sidebar, Header, Outletを配置
 */
export function AppLayout() {
  const { projectId } = useParams();
  const currentView = useCurrentView();
  const [showProjectForm, setShowProjectForm] = useState(false);
  const { isDark } = useTheme();

  const { createProject, getProjectById } = useProjects();

  const selectedProject = getProjectById(projectId || "");

  const handleCreateProject = (data: { name: string; do: string }) => {
    createProject(data);
    setShowProjectForm(false);
  };

  const containerStyle = useMemo(
    () =>
      [
        "flex h-screen overflow-hidden",
        isDark
          ? "bg-dark-bg"
          : "bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50",
      ].join(" "),
    [isDark]
  );

  return (
    <div className={containerStyle}>
      <Sidebar />

      <div className="relative z-20 flex flex-1 flex-col overflow-auto">
        <Header
          currentView={currentView}
          selectedProject={selectedProject}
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
