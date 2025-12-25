import type { Design, Hobbit, Novel, Project } from "@/types";
import { create } from "zustand";

/**
 * AppState - アプリケーション全体の状態
 */
interface AppState {
  // State
  projects: Project[];
  hobbits: Hobbit[];
  designs: Design[];
  novels: Novel[];

  // Project actions
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Hobbit actions
  addHobbit: (hobbit: Hobbit) => void;
  updateHobbit: (id: string, updates: Partial<Hobbit>) => void;
  deleteHobbit: (id: string) => void;

  // Design actions
  addDesign: (design: Design) => void;
  addDesigns: (designs: Design[]) => void;
  updateDesign: (id: string, updates: Partial<Design>) => void;
  deleteDesign: (id: string) => void;
  deleteDesignsByHobbitId: (hobbitId: string) => void;

  // Novel actions
  addNovel: (novel: Novel) => void;
  updateNovel: (id: string, updates: Partial<Novel>) => void;
  deleteNovel: (id: string) => void;
}

/**
 * useAppStore - Zustandストア
 * アプリケーション全体の状態管理
 */
export const useAppStore = create<AppState>((set) => ({
  // Initial state
  projects: [
    {
      id: "1",
      name: "キャリアアップ",
      do: "フロントエンドエンジニアとして転職する",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ],

  hobbits: [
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
  ],

  designs: [],

  novels: [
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
  ],

  // Project actions
  addProject: (project) =>
    set((state) => ({
      projects: [...state.projects, project],
    })),

  updateProject: (id, updates) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p
      ),
    })),

  deleteProject: (id) =>
    set((state) => {
      const projectHobbitIds = state.hobbits
        .filter((h) => h.projectId === id)
        .map((h) => h.id);

      return {
        projects: state.projects.filter((p) => p.id !== id),
        hobbits: state.hobbits.filter((h) => h.projectId !== id),
        designs: state.designs.filter(
          (d) => !projectHobbitIds.includes(d.hobbitId)
        ),
        novels: state.novels.filter(
          (n) => !projectHobbitIds.includes(n.hobbitId)
        ),
      };
    }),

  // Hobbit actions
  addHobbit: (hobbit) =>
    set((state) => ({
      hobbits: [...state.hobbits, hobbit],
    })),

  updateHobbit: (id, updates) =>
    set((state) => ({
      hobbits: state.hobbits.map((h) =>
        h.id === id ? { ...h, ...updates, updatedAt: Date.now() } : h
      ),
    })),

  deleteHobbit: (id) =>
    set((state) => ({
      hobbits: state.hobbits.filter((h) => h.id !== id),
      designs: state.designs.filter((d) => d.hobbitId !== id),
    })),

  // Design actions
  addDesign: (design) =>
    set((state) => ({
      designs: [...state.designs, design],
    })),

  addDesigns: (designs) =>
    set((state) => ({
      designs: [...state.designs, ...designs],
    })),

  updateDesign: (id, updates) =>
    set((state) => ({
      designs: state.designs.map((d) =>
        d.id === id ? { ...d, ...updates, updatedAt: Date.now() } : d
      ),
    })),

  deleteDesign: (id) =>
    set((state) => ({
      designs: state.designs.filter((d) => d.id !== id),
    })),

  deleteDesignsByHobbitId: (hobbitId) =>
    set((state) => ({
      designs: state.designs.filter((d) => d.hobbitId !== hobbitId),
    })),

  // Novel actions
  addNovel: (novel) =>
    set((state) => ({
      novels: [...state.novels, novel],
    })),

  updateNovel: (id, updates) =>
    set((state) => ({
      novels: state.novels.map((n) =>
        n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n
      ),
    })),

  deleteNovel: (id) =>
    set((state) => {
      const novelToDelete = state.novels.find((n) => n.id === id);
      return {
        novels: state.novels.filter((n) => n.id !== id),
        hobbits: novelToDelete
          ? state.hobbits.filter((h) => h.id !== novelToDelete.hobbitId)
          : state.hobbits,
      };
    }),
}));
