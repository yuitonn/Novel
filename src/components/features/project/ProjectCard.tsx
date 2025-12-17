import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, MoreVertical, Pencil, Trash2 } from "lucide-react";
import type { Project } from "../../../types";

interface ProjectCardProps {
  project: Project;
  color: { bg: string; border: string };
  onSelect: () => void;
  onUpdate: (updates: Partial<Project>) => void;
  onDelete: () => void;
}

export function ProjectCard({
  project,
  color,
  onSelect,
  onUpdate,
  onDelete,
}: ProjectCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(project.name);
  const [doText, setDoText] = useState(project.do);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSave = () => {
    onUpdate({ name, do: doText });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="rounded-3xl border border-white/60 bg-white/90 p-10 shadow-lg backdrop-blur-sm">
        <div className="mb-8 flex items-start gap-8">
          <div
            className="h-24 w-24 flex-shrink-0 rounded-2xl shadow-md"
            style={{ backgroundColor: color.bg }}
          />
          <div className="flex-1">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mb-5 w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="プロジェクト名"
            />
            <textarea
              value={doText}
              onChange={(e) => setDoText(e.target.value)}
              className="min-h-[120px] w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base leading-relaxed tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="達成したいこと"
            />
          </div>
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleSave}
            className="rounded-2xl bg-gradient-to-r from-blue-500 to-blue-400 px-8 py-4 text-base tracking-wide text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            保存
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
              setName(project.name);
              setDoText(project.do);
            }}
            className="rounded-2xl bg-gray-100 px-8 py-4 text-base tracking-wide text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
          >
            キャンセル
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative">
      <div
        onClick={onSelect}
        className="cursor-pointer rounded-3xl border border-white/60 bg-white/90 p-10 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
      >
        {/* Menu */}
        <div className="absolute right-7 top-7" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="rounded-xl p-3 opacity-0 transition-all duration-300 hover:bg-gray-100/80 group-hover:opacity-100"
          >
            <MoreVertical className="h-5 w-5 text-gray-500" />
          </button>

          {showMenu && (
            <div className="absolute right-0 z-10 mt-3 w-48 overflow-hidden rounded-2xl border border-white/60 bg-white/95 shadow-xl backdrop-blur-md">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                  setShowMenu(false);
                }}
                className="flex w-full items-center gap-3.5 px-6 py-4 text-sm tracking-wide text-gray-700 transition-colors hover:bg-blue-50/80"
              >
                <Pencil className="h-4 w-4" />
                <span>編集</span>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm("このプロジェクトを削除しますか？")) {
                    onDelete();
                  }
                  setShowMenu(false);
                }}
                className="flex w-full items-center gap-3.5 border-t border-gray-100/50 px-6 py-4 text-sm tracking-wide text-red-600 transition-colors hover:bg-red-50/80"
              >
                <Trash2 className="h-4 w-4" />
                <span>削除</span>
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex items-start gap-8">
          {/* Icon */}
          <div
            className="h-24 w-24 flex-shrink-0 rounded-2xl shadow-md"
            style={{ backgroundColor: color.bg }}
          />

          {/* Text */}
          <div className="min-w-0 flex-1 pt-2">
            <h3 className="tracking-wide text-gray-800">{project.name}</h3>
          </div>

          {/* Arrow */}
          <div className="flex-shrink-0 pt-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-50 shadow-sm transition-all duration-300 group-hover:from-blue-200 group-hover:to-blue-100">
              <ArrowRight className="h-5 w-5 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Progress bars */}
        <div className="ml-32 mt-8 flex gap-4">
          <div className="h-2.5 flex-1 rounded-full bg-gradient-to-r from-blue-200 to-blue-100 shadow-sm" />
          <div className="h-2.5 flex-1 rounded-full bg-gradient-to-r from-purple-200 to-purple-100 shadow-sm" />
        </div>
      </div>
    </div>
  );
}
