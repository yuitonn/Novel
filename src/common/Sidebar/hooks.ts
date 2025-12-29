import { useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import type { ViewType } from "./types";

export function useCurrentView(): ViewType {
  const { pathname } = useLocation();
  return useMemo(() => {
    const viewPathMap: Record<string, ViewType> = {
      "/settings": "settings",
      "/novels": "novel",
      "/hobbits": "hobbit",
      "/designs": "design",
    };
    for (const [segment, view] of Object.entries(viewPathMap)) {
      if (pathname.includes(segment)) return view;
    }
    return "project";
  }, [pathname]);
}

function buildNavigationPath(view: ViewType, projectId: string | null): string {
  const basePath = projectId ? `/projects/${projectId}` : "/projects";

  const pathMap: Record<ViewType, string> = {
    settings: "/settings",
    project: basePath,
    hobbit: `${basePath}/hobbits`,
    design: `${basePath}/designs`,
    novel: `${basePath}/novels`,
  };

  return projectId
    ? pathMap[view]
    : view === "settings"
      ? "/settings"
      : "/projects";
}

export function useSidebarState() {
  const navigate = useNavigate();
  const { projectId: urlProjectId } = useParams();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const selectedProjectId = urlProjectId || null;

  const handleNavigate = (view: ViewType) => {
    navigate(buildNavigationPath(view, selectedProjectId));
    setIsMobileOpen(false);
  };

  const handleSelectProject = (projectId: string) => {
    navigate(`/projects/${projectId}`);
    setIsMobileOpen(false);
  };

  const openMobile = () => setIsMobileOpen(true);
  const closeMobile = () => setIsMobileOpen(false);

  return {
    selectedProjectId,
    isMobileOpen,
    handleNavigate,
    handleSelectProject,
    openMobile,
    closeMobile,
  };
}
