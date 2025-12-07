import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, MoreVertical, Pencil, Trash2 } from 'lucide-react';
import type { Project } from '../../../types';

interface ProjectCardProps {
  project: Project;
  color: { bg: string; border: string };
  onSelect: () => void;
  onUpdate: (updates: Partial<Project>) => void;
  onDelete: () => void;
}

export function ProjectCard({ project, color, onSelect, onUpdate, onDelete }: ProjectCardProps) {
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
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSave = () => {
    onUpdate({ name, do: doText });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="p-10 bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg border border-white/60">
        <div className="flex items-start gap-8 mb-8">
          <div 
            className="w-24 h-24 flex-shrink-0 rounded-2xl shadow-md"
            style={{ backgroundColor: color.bg }}
          />
          <div className="flex-1">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-6 py-4 bg-white rounded-2xl border border-gray-200/50 shadow-sm mb-5 focus:outline-none focus:ring-2 focus:ring-blue-300/50 transition-all text-base tracking-wide"
              placeholder="プロジェクト名"
            />
            <textarea
              value={doText}
              onChange={(e) => setDoText(e.target.value)}
              className="w-full px-6 py-4 bg-white rounded-2xl border border-gray-200/50 shadow-sm min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-300/50 transition-all text-base tracking-wide leading-relaxed"
              placeholder="達成したいこと"
            />
          </div>
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleSave}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-base tracking-wide"
          >
            保存
          </button>
          <button
            onClick={() => {
              setIsEditing(false);
              setName(project.name);
              setDoText(project.do);
            }}
            className="px-8 py-4 bg-gray-100 text-gray-700 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 text-base tracking-wide"
          >
            キャンセル
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative group">
      <div
        onClick={onSelect}
        className="p-10 bg-white/90 backdrop-blur-sm rounded-3xl cursor-pointer shadow-lg hover:shadow-2xl border border-white/60 transition-all duration-300 hover:-translate-y-1"
      >
        {/* Menu */}
        <div className="absolute top-7 right-7" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-3 rounded-xl hover:bg-gray-100/80 opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <MoreVertical className="w-5 h-5 text-gray-500" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-3 w-48 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-white/60 overflow-hidden z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-3.5 px-6 py-4 text-sm text-gray-700 hover:bg-blue-50/80 transition-colors tracking-wide"
              >
                <Pencil className="w-4 h-4" />
                <span>編集</span>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm('このプロジェクトを削除しますか？')) {
                    onDelete();
                  }
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-3.5 px-6 py-4 text-sm text-red-600 hover:bg-red-50/80 border-t border-gray-100/50 transition-colors tracking-wide"
              >
                <Trash2 className="w-4 h-4" />
                <span>削除</span>
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex items-start gap-8">
          {/* Icon */}
          <div 
            className="w-24 h-24 flex-shrink-0 rounded-2xl shadow-md"
            style={{ backgroundColor: color.bg }}
          />

          {/* Text */}
          <div className="flex-1 min-w-0 pt-2">
            <h3 className="text-gray-800 tracking-wide">{project.name}</h3>
          </div>

          {/* Arrow */}
          <div className="flex-shrink-0 pt-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center group-hover:from-blue-200 group-hover:to-blue-100 transition-all duration-300 shadow-sm">
              <ArrowRight className="w-5 h-5 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Progress bars */}
        <div className="flex gap-4 mt-8 ml-32">
          <div className="flex-1 h-2.5 bg-gradient-to-r from-blue-200 to-blue-100 rounded-full shadow-sm" />
          <div className="flex-1 h-2.5 bg-gradient-to-r from-purple-200 to-purple-100 rounded-full shadow-sm" />
        </div>
      </div>
    </div>
  );
}
