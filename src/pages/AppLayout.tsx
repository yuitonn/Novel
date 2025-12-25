import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { ProjectForm } from "@/features/project";
import type { Design, Hobbit, Novel, Project } from "@/types";
import { useState } from "react";
import { Outlet, useLocation, useParams } from "react-router";

/**
 * AppDataContext - 子ルートに渡すデータコンテキストの型
 */
export type AppDataContext = {
  projects: Project[];
  hobbits: Hobbit[];
  designs: Design[];
  novels: Novel[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  setHobbits: React.Dispatch<React.SetStateAction<Hobbit[]>>;
  setDesigns: React.Dispatch<React.SetStateAction<Design[]>>;
  setNovels: React.Dispatch<React.SetStateAction<Novel[]>>;
  showProjectForm: boolean;
  setShowProjectForm: React.Dispatch<React.SetStateAction<boolean>>;
};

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
 * Sidebar, Header, Outletを配置し、データ状態を管理
 * Requirements: 1.1, 1.2, 9.1
 */
export function AppLayout() {
  const { projectId } = useParams();
  const currentView = useCurrentView();
  const [showProjectForm, setShowProjectForm] = useState(false);

  // データ状態
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "キャリアアップ",
      do: "フロントエンドエンジニアとして転職する",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ]);

  const [hobbits, setHobbits] = useState<Hobbit[]>([
    {
      id: "test-hobbit-1",
      projectId: "1",
      title: "React学習",
      description: "Reactの基礎を学ぶ",
      quadrant: "action",
      hasDesign: true,
      isLeft: false,
      status: "completed",
      createdAt: Date.now() - 86400000,
      updatedAt: Date.now() - 3600000,
    },
  ]);

  const [designs, setDesigns] = useState<Design[]>([]);

  const [novels, setNovels] = useState<Novel[]>([
    {
      id: "test-novel-1",
      hobbitId: "test-hobbit-1",
      designId: "test-design-1",
      label: "学んだ",
      note: "Reactの基本的なフックについて理解が深まりました。",
      content:
        "# React学習の振り返り\n\n## 学んだこと\n\n今回はReactの基礎について学習しました。",
      isPublished: false,
      createdAt: Date.now() - 3600000,
      updatedAt: Date.now() - 3600000,
    },
  ]);

  const selectedProject = projects.find((p) => p.id === projectId);
  const selectedHobbit = hobbits.find((h) => h.projectId === projectId);

  const handleCreateProject = (data: { name: string; do: string }) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: data.name,
      do: data.do,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setProjects([...projects, newProject]);
    setShowProjectForm(false);
  };

  // OutletContextで子ルートに渡すデータ
  const outletContext: AppDataContext = {
    projects,
    hobbits,
    designs,
    novels,
    setProjects,
    setHobbits,
    setDesigns,
    setNovels,
    showProjectForm,
    setShowProjectForm,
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
          <Outlet context={outletContext} />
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
