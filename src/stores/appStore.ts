import { create } from "zustand";

/**
 * AppState - UIステートのみ管理
 * サーバーステート（projects, hobbits, designs, novels）はSWRで管理
 */
interface AppState {
  // UI State
  sidebarOpen: boolean;
  selectedProjectId: string | null;

  // UI Actions
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSelectedProjectId: (id: string | null) => void;
}

/**
 * useAppStore - Zustandストア（UIステート専用）
 */
export const useAppStore = create<AppState>((set) => ({
  // Initial UI state
  sidebarOpen: true,
  selectedProjectId: null,

  // UI Actions
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSelectedProjectId: (id) => set({ selectedProjectId: id }),
}));
