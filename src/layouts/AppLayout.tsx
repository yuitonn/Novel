import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { ProjectForm, useProjects } from "@/features/app/project";
import { useMemo, useState } from "react";
import { Outlet, useLocation } from "react-router";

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
 */
export function AppLayout() {
  const currentView = useCurrentView();
  const [showProjectForm, setShowProjectForm] = useState(false);

  const { createProject } = useProjects();

  const handleCreateProject = (data: { name: string; do: string }) => {
    createProject(data);
    setShowProjectForm(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-[#1a1525] dark:via-[#1a1525] dark:to-[#1a1525]">
      <Sidebar />

      <div className="scrollbar-hide relative z-20 flex flex-1 flex-col overflow-auto">
        <Header
          currentView={currentView}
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
