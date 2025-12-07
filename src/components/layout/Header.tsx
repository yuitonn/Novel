import React from 'react';
import { Plus, Projector, ListChecks, PenTool, Sparkles, Settings } from 'lucide-react';
import type { Project, Hobbit } from '../../types';

interface HeaderProps {
  currentView: 'project' | 'hobbit' | 'design' | 'novel' | 'settings';
  selectedProject?: Project;
  selectedHobbit?: Hobbit;
  onAddClick?: () => void;
}

export function Header({ currentView, selectedProject, selectedHobbit, onAddClick }: HeaderProps) {
  const getSectionInfo = () => {
    switch (currentView) {
      case 'project':
        return {
          icon: Projector,
          title: 'Projector',
          description: 'プロジェクトを管理',
          color: 'from-blue-100 to-blue-50',
          iconColor: 'text-blue-600',
          borderColor: 'border-blue-200/50',
        };
      case 'hobbit':
        return {
          icon: ListChecks,
          title: 'Hobbit',
          description: 'タスクマトリクス',
          color: 'from-purple-100 to-purple-50',
          iconColor: 'text-purple-600',
          borderColor: 'border-purple-200/50',
        };
      case 'design':
        return {
          icon: PenTool,
          title: 'Design',
          description: '設計と準備',
          color: 'from-pink-100 to-pink-50',
          iconColor: 'text-pink-600',
          borderColor: 'border-pink-200/50',
        };
      case 'novel':
        return {
          icon: Sparkles,
          title: 'Novel',
          description: '成果を記録',
          color: 'from-yellow-100 to-yellow-50',
          iconColor: 'text-yellow-600',
          borderColor: 'border-yellow-200/50',
        };
      case 'settings':
        return {
          icon: Settings,
          title: 'Settings',
          description: 'アカウント設定',
          color: 'from-gray-100 to-gray-50',
          iconColor: 'text-gray-600',
          borderColor: 'border-gray-200/50',
        };
      default:
        return {
          icon: Projector,
          title: '',
          description: '',
          color: 'from-gray-100 to-gray-50',
          iconColor: 'text-gray-600',
          borderColor: 'border-gray-200/50',
        };
    }
  };

  const sectionInfo = getSectionInfo();
  const Icon = sectionInfo.icon;

  return (
    <header className="bg-gradient-to-br px-6 from-blue-50/30 via-purple-50/20 to-pink-50/30 backdrop-blur-sm pt-14 border-b border-white/60">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Section Info with Icon */}
        <div className="flex items-center gap-4">
          {/* Icon */}
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${sectionInfo.color} flex items-center justify-center shadow-lg border ${sectionInfo.borderColor}`}
          >
            <Icon className={`w-7 h-7 ${sectionInfo.iconColor}`} />
          </div>

          {/* Title and Description */}
          <div className="flex flex-col">
            <h1 className="text-gray-900 tracking-wide">{sectionInfo.title}</h1>
            <p className="text-sm text-gray-600 tracking-wide mt-0.5">{sectionInfo.description}</p>
          </div>
        </div>

        {/* Action Button */}
        {onAddClick && (
          <button
            onClick={onAddClick}
            className="group flex items-center gap-2 md:gap-2.5 px-4 md:px-7 py-2.5 md:py-3.5 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            <span className="text-sm md:text-base tracking-wide whitespace-nowrap">新規作成</span>
          </button>
        )}
      </div>
    </header>
  );
}
