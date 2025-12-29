import { LOGO_DARK, LOGO_LIGHT } from "../domain";
import type { SidebarContentProps } from "../types";
import { ProjectDropdown } from "./ProjectDropdown";
import { SidebarNav } from "./SidebarNav";
import { UserProfile } from "./UserProfile";

export function SidebarContent({
  projects,
  selectedProjectId,
  currentView,
  onNavigate,
  onSelectProject,
  userName,
  isDark,
}: SidebarContentProps) {
  return (
    <>
      <div className="mb-6 flex-shrink-0">
        <img
          src={isDark ? LOGO_DARK : LOGO_LIGHT}
          alt="Novel Logo"
          className="h-12 w-auto object-contain md:h-14"
        />
      </div>

      <div className="-mr-2 flex-1 overflow-y-auto pr-2">
        <ProjectDropdown
          projects={projects}
          selectedProjectId={selectedProjectId}
          onSelect={onSelectProject}
        />
        <SidebarNav currentView={currentView} onNavigate={onNavigate} />
      </div>

      <UserProfile userName={userName} onNavigate={onNavigate} />
    </>
  );
}
