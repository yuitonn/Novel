import type { Project } from "@/types";

// Domain types
export type ViewType = "project" | "hobbit" | "design" | "novel" | "settings";

export interface MenuItem {
  id: ViewType;
  label: string;
  color: string;
}

// Component Props
export interface ProjectDropdownProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelect: (projectId: string) => void;
}

export interface SidebarNavProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

export interface UserProfileProps {
  userName: string;
  onNavigate: (view: ViewType) => void;
}

export interface SidebarContentProps {
  projects: Project[];
  selectedProjectId: string | null;
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  onSelectProject: (projectId: string) => void;
  userName: string;
  isDark: boolean;
}
