import type { MenuItem, ViewType } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  { id: "project", label: "Projector", color: "from-blue-100 to-blue-50" },
  { id: "hobbit", label: "Hobbit", color: "from-purple-100 to-purple-50" },
  { id: "design", label: "Design", color: "from-pink-100 to-pink-50" },
  { id: "novel", label: "Novel", color: "from-yellow-100 to-yellow-50" },
];

export const VIEW_PATH_MAP: Record<Exclude<ViewType, "project">, string> = {
  settings: "/settings",
  novel: "/novels",
  hobbit: "/hobbits",
  design: "/designs",
};

export const LOGO_LIGHT = "/images/logo.png";
export const LOGO_DARK = "/images/novel-dark.png";
