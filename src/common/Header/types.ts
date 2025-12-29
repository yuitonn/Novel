import type { LucideIcon } from "lucide-react";

export type ViewType = "project" | "hobbit" | "design" | "novel" | "settings";

export interface SectionInfo {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  iconColor: string;
  borderColor: string;
}

export interface HeaderProps {
  currentView: ViewType;
  onAddClick?: () => void;
}
