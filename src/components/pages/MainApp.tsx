import React, { useState } from "react";
import { ProjectList } from "../features/project/ProjectList";
import { ProjectDetail } from "../features/project/ProjectDetail";
import { HobbitCanvas } from "../features/hobbit/HobbitCanvas";
import { DesignView } from "../features/design/DesignView";
import { DesignListView } from "../features/design/DesignListView";
import { ActionView } from "../features/action/ActionView";
import { HobbitCheckView } from "../features/hobbit/HobbitCheckView";
import { NovelView } from "../features/novel/NovelView";
import { NovelDetail } from "../features/novel/NovelDetail";
import { UserSettingsPage } from "./UserSettingsPage";
import { Header } from "../layout/Header";
import { Sidebar } from "../layout/Sidebar";
import { ProjectForm } from "../features/project/ProjectForm";
import type { Project, Hobbit, Design, Novel } from "../../types";

interface MainAppProps {
  onLogout?: () => void;
}

export function MainApp({ onLogout }: MainAppProps = {}) {
  const [currentView, setCurrentView] = useState<
    "project" | "hobbit" | "design" | "novel" | "settings"
  >("project");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    "1"
  ); // デフォルトで最初のプロジェクトを選択
  const [selectedHobbitId, setSelectedHobbitId] = useState<string | null>(null);
  const [selectedNovelId, setSelectedNovelId] = useState<string | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);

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
      createdAt: Date.now() - 86400000, // 1日前
      updatedAt: Date.now() - 3600000, // 1時間前
    },
  ]);

  const [designs, setDesigns] = useState<Design[]>([]);

  const [novels, setNovels] = useState<Novel[]>([
    {
      id: "test-novel-1",
      hobbitId: "test-hobbit-1",
      designId: "test-design-1",
      label: "学んだ",
      note: "Reactの基本的なフックについて理解が深まりました。特にuseStateとuseEffectの使い方がよくわかりました。",
      content:
        "# React学習の振り返り\n\n## 学んだこと\n\n今回はReactの基礎について学習しました。\n\n### useState\n\n状態管理の基本となるフックです。\n\n```javascript\nconst [count, setCount] = useState(0);\n```\n\n### useEffect\n\n副作用を扱うためのフックです。\n\n- データフェッチ\n- イベントリスナーの登録\n- タイマーの設定\n\nなどに使用できます。\n\n## まとめ\n\nReactのフックを使うことで、関数コンポーネントでも状態管理ができるようになりました！",
      isPublished: false,
      createdAt: Date.now() - 3600000,
      updatedAt: Date.now() - 3600000,
    },
  ]);

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentView("hobbit");
  };

  const handleSelectHobbit = (hobbitId: string) => {
    setSelectedHobbitId(hobbitId);
    setCurrentView("design");
  };

  const handleBackToProjects = () => {
    setCurrentView("project");
    setSelectedProjectId(null);
  };

  const handleBackToHobbits = () => {
    setCurrentView("hobbit");
    setSelectedHobbitId(null);
  };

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
    // 新規作成したプロジェクトを選択状態にして詳細画面に遷移
    setSelectedProjectId(newProject.id);
    setCurrentView("project");
  };

  const handleCreateHobbitWithDesigns = (
    hobbit: Hobbit,
    designData?: Array<{ title: string; items: string[] }>
  ) => {
    // Hobbitを作成
    setHobbits([...hobbits, hobbit]);

    // Designも同時に作成
    if (designData && designData.length > 0) {
      const newDesigns: Design[] = designData.map((d, index) => ({
        id: `${hobbit.id}-design-${index}`,
        hobbitId: hobbit.id,
        title: d.title,
        description: undefined,
        items: d.items.map((itemTitle, itemIndex) => ({
          id: `${hobbit.id}-design-${index}-item-${itemIndex}`,
          title: itemTitle,
          order: itemIndex,
          completed: false,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        })),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }));
      setDesigns([...designs, ...newDesigns]);
    }
  };

  const selectedProject = projects.find((p) => p.id === selectedProjectId);
  const selectedHobbit = hobbits.find((h) => h.id === selectedHobbitId);
  const selectedNovel = novels.find((n) => n.id === selectedNovelId);

  const handleSelectNovel = (novelId: string) => {
    console.log("Novel selected:", novelId);
    setSelectedNovelId(novelId);
  };

  const handleBackToNovels = () => {
    setSelectedNovelId(null);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Sidebar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={handleSelectProject}
        currentView={currentView}
        onNavigate={setCurrentView}
      />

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
          {/* Remove padding that was breaking desktop */}
          {currentView === "project" && (
            <ProjectDetail
              project={selectedProject || null}
              hobbits={
                selectedProjectId
                  ? hobbits.filter((h) => h.projectId === selectedProjectId)
                  : []
              }
              novels={
                selectedProjectId
                  ? novels.filter((n) => {
                      const hobbit = hobbits.find((h) => h.id === n.hobbitId);
                      return hobbit?.projectId === selectedProjectId;
                    })
                  : []
              }
              onUpdateProject={(id, updates) => {
                setProjects(
                  projects.map((p) =>
                    p.id === id
                      ? { ...p, ...updates, updatedAt: Date.now() }
                      : p
                  )
                );
              }}
              onDeleteProject={(id) => {
                // プロジェクトに紐づくすべてのデータを削除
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
                setSelectedProjectId(null);
                setCurrentView("project");
              }}
            />
          )}

          {currentView === "hobbit" && selectedProjectId && (
            <HobbitCanvas
              projectId={selectedProjectId}
              hobbits={hobbits.filter((h) => h.projectId === selectedProjectId)}
              onSelectHobbit={handleSelectHobbit}
              onCreateHobbit={handleCreateHobbitWithDesigns}
              onUpdateHobbit={(id, updates) => {
                setHobbits(
                  hobbits.map((h) =>
                    h.id === id
                      ? { ...h, ...updates, updatedAt: Date.now() }
                      : h
                  )
                );
              }}
              onDeleteHobbit={(id) => {
                setHobbits(hobbits.filter((h) => h.id !== id));
              }}
              onCreateNovel={(novel) => {
                setNovels([...novels, novel]);
                // 完了したHobbitのDesignを削除
                setDesigns(
                  designs.filter((d) => d.hobbitId !== novel.hobbitId)
                );
                setSelectedHobbitId(null); // Hobbit選択をリセット
                setCurrentView("novel");
              }}
            />
          )}

          {currentView === "design" && (
            <>
              {selectedHobbitId && selectedHobbit ? (
                <>
                  {selectedHobbit.quadrant === "design" ? (
                    <DesignView
                      hobbitId={selectedHobbitId}
                      hobbit={selectedHobbit}
                      designs={designs.filter(
                        (d) => d.hobbitId === selectedHobbitId
                      )}
                      onCreateDesign={(design) =>
                        setDesigns([...designs, design])
                      }
                      onUpdateDesign={(id, updates) => {
                        setDesigns(
                          designs.map((d) =>
                            d.id === id
                              ? { ...d, ...updates, updatedAt: Date.now() }
                              : d
                          )
                        );
                      }}
                      onDeleteDesign={(id) => {
                        setDesigns(designs.filter((d) => d.id !== id));
                      }}
                      onUpdateHobbit={(updates) => {
                        setHobbits(
                          hobbits.map((h) =>
                            h.id === selectedHobbitId
                              ? { ...h, ...updates, updatedAt: Date.now() }
                              : h
                          )
                        );
                      }}
                      onCreateNovel={(novel) => {
                        setNovels([...novels, novel]);
                        setCurrentView("novel");
                      }}
                    />
                  ) : selectedHobbit.quadrant === "hold_delete" ||
                    selectedHobbit.quadrant === "leave_action" ? (
                    <HobbitCheckView
                      hobbitId={selectedHobbitId}
                      hobbit={selectedHobbit}
                      onUpdateHobbit={(updates) => {
                        setHobbits(
                          hobbits.map((h) =>
                            h.id === selectedHobbitId
                              ? { ...h, ...updates, updatedAt: Date.now() }
                              : h
                          )
                        );
                      }}
                      onCreateNovel={(novel) => {
                        setNovels([...novels, novel]);
                        // 完了したHobbitのDesignを削除
                        setDesigns(
                          designs.filter((d) => d.hobbitId !== selectedHobbitId)
                        );
                        setSelectedHobbitId(null); // Hobbit選択をリセット
                        setCurrentView("novel");
                      }}
                    />
                  ) : (
                    <ActionView
                      hobbitId={selectedHobbitId}
                      hobbit={selectedHobbit}
                      designs={designs.filter(
                        (d) => d.hobbitId === selectedHobbitId
                      )}
                      onUpdateDesign={(id, updates) => {
                        setDesigns(
                          designs.map((d) =>
                            d.id === id
                              ? { ...d, ...updates, updatedAt: Date.now() }
                              : d
                          )
                        );
                      }}
                      onUpdateHobbit={(updates) => {
                        setHobbits(
                          hobbits.map((h) =>
                            h.id === selectedHobbitId
                              ? { ...h, ...updates, updatedAt: Date.now() }
                              : h
                          )
                        );
                      }}
                      onCreateNovel={(novel) => {
                        setNovels([...novels, novel]);
                        // 完了したHobbitのDesignを削除
                        setDesigns(
                          designs.filter((d) => d.hobbitId !== selectedHobbitId)
                        );
                        setSelectedHobbitId(null); // Hobbit選択をリセット
                        setCurrentView("novel");
                      }}
                    />
                  )}
                </>
              ) : (
                selectedProjectId && (
                  <DesignListView
                    projectId={selectedProjectId}
                    hobbits={hobbits}
                    onSelectHobbit={handleSelectHobbit}
                  />
                )
              )}
            </>
          )}

          {currentView === "novel" && selectedProjectId && (
            <>
              {selectedNovelId && selectedNovel ? (
                (() => {
                  console.log("Rendering NovelDetail:", {
                    selectedNovelId,
                    selectedNovel,
                  });
                  const novelHobbit = hobbits.find(
                    (h) => h.id === selectedNovel.hobbitId
                  );
                  const novelDesign = designs.find(
                    (d) => d.id === selectedNovel.designId
                  );
                  console.log("Found hobbit and design:", {
                    novelHobbit,
                    novelDesign,
                  });

                  if (!novelHobbit) {
                    return (
                      <div className="py-20 text-center text-gray-500">
                        Hobbitが見つかりません
                      </div>
                    );
                  }

                  return (
                    <NovelDetail
                      novel={selectedNovel}
                      hobbit={novelHobbit}
                      design={novelDesign}
                      onUpdate={(id, updates) => {
                        setNovels(
                          novels.map((n) =>
                            n.id === id ? { ...n, ...updates } : n
                          )
                        );
                      }}
                      onDelete={(id) => {
                        console.log("Deleting novel:", id);
                        const novelToDelete = novels.find((n) => n.id === id);
                        const updatedNovels = novels.filter((n) => n.id !== id);
                        console.log("Updated novels:", updatedNovels);
                        setNovels(updatedNovels);

                        // Novelに紐づいているHobbitも削除
                        if (novelToDelete) {
                          console.log(
                            "Deleting associated hobbit:",
                            novelToDelete.hobbitId
                          );
                          setHobbits(
                            hobbits.filter(
                              (h) => h.id !== novelToDelete.hobbitId
                            )
                          );
                        }

                        setSelectedNovelId(null);
                      }}
                      onBack={handleBackToNovels}
                    />
                  );
                })()
              ) : (
                <NovelView
                  projectId={selectedProjectId}
                  hobbits={hobbits}
                  designs={designs}
                  novels={novels}
                  onSelectNovel={handleSelectNovel}
                  onDeleteNovel={(id) => {
                    const novelToDelete = novels.find((n) => n.id === id);
                    setNovels(novels.filter((n) => n.id !== id));

                    // Novelに紐づいているHobbitも削除
                    if (novelToDelete) {
                      console.log(
                        "Deleting associated hobbit from NovelView:",
                        novelToDelete.hobbitId
                      );
                      setHobbits(
                        hobbits.filter((h) => h.id !== novelToDelete.hobbitId)
                      );
                    }
                  }}
                />
              )}
            </>
          )}

          {currentView === "settings" && (
            <UserSettingsPage
              onBack={() => setCurrentView("project")}
              onLogout={() => {
                if (onLogout) {
                  onLogout();
                }
              }}
            />
          )}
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
