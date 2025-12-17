import React from "react";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "../../../types";

interface ProjectListProps {
  projects: Project[];
  onSelectProject: (projectId: string) => void;
  onCreateProject: (project: Project) => void;
  onUpdateProject: (id: string, updates: Partial<Project>) => void;
  onDeleteProject: (id: string) => void;
  onOpenForm: () => void;
}

export function ProjectList({
  projects,
  onSelectProject,
  onUpdateProject,
  onDeleteProject,
}: ProjectListProps) {
  const colors = [
    { bg: "#E3F2FD", border: "#90CAF9" },
    { bg: "#FCE4EC", border: "#F48FB1" },
    { bg: "#E8F5E9", border: "#A5D6A7" },
    { bg: "#FFF9C4", border: "#FFF59D" },
    { bg: "#F3E5F5", border: "#CE93D8" },
    { bg: "#FFE0B2", border: "#FFCC80" },
  ];

  return (
    <div className="p-10">
      <div className="mx-auto max-w-6xl">
        {/* Main Container */}
        <div className="relative h-[100vh] rounded-3xl border border-white/60 bg-white/90 p-20 shadow-xl backdrop-blur-sm">
          {/* Logo watermark */}
          <div className="absolute bottom-4 right-12">
            <div className="rounded-full border border-gray-200/50 bg-white/80 px-6 py-3 shadow-sm backdrop-blur-sm">
              <span className="text-sm tracking-wider text-gray-400">
                forDo
              </span>
            </div>
          </div>

          {/* Project Cards */}
          <div className="space-y-10">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                color={colors[index % colors.length]}
                onSelect={() => onSelectProject(project.id)}
                onUpdate={(updates) => onUpdateProject(project.id, updates)}
                onDelete={() => onDeleteProject(project.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
