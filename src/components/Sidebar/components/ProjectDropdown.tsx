import { Dropdown, type DropdownOption } from "@/components/Dropdown";
import type { Project } from "@/types";
import { useMemo } from "react";

interface ProjectDropdownProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelect: (projectId: string) => void;
}

export function ProjectDropdown({
  projects,
  selectedProjectId,
  onSelect,
}: ProjectDropdownProps) {
  const options: DropdownOption[] = useMemo(
    () => projects.map((p) => ({ value: p.id, label: p.name })),
    [projects]
  );

  if (projects.length === 0) return null;

  return (
    <div className="mb-6">
      <div className="mb-2 px-2 text-xs tracking-wide text-gray-500 dark:text-gray-400">
        Projects
      </div>
      <Dropdown
        options={options}
        value={selectedProjectId || ""}
        onChange={onSelect}
        placeholder="Select Project"
        className="sidebar-project-dropdown"
      />
    </div>
  );
}
