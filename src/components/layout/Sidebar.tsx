import React from 'react';
import {
  Home,
  Target,
  Lightbulb,
  BookOpen,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  User,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { Project } from '../../types';

// 画像パスを定数として定義（ローカル開発用）
const logoImage = '/images/logo.png';

interface SidebarProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelectProject: (projectId: string) => void;
  currentView: 'project' | 'hobbit' | 'design' | 'novel' | 'settings';
  onNavigate: (view: 'project' | 'hobbit' | 'design' | 'novel' | 'settings') => void;
}

interface SidebarContentProps {
  projects: Project[];
  selectedProjectId: string | null;
  selectedProject: Project | undefined;
  isDropdownOpen: boolean;
  setIsDropdownOpen: (open: boolean) => void;
  currentView: 'project' | 'hobbit' | 'design' | 'novel' | 'settings';
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  handleSelectProject: (projectId: string) => void;
  handleNavigate: (view: 'project' | 'hobbit' | 'design' | 'novel' | 'settings') => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({
  projects,
  selectedProjectId,
  selectedProject,
  isDropdownOpen,
  setIsDropdownOpen,
  currentView,
  dropdownRef,
  handleSelectProject,
  handleNavigate,
}) => {
  const menuItems = [
    { id: 'project' as const, label: 'Projector', color: 'from-blue-100 to-blue-50' },
    { id: 'hobbit' as const, label: 'Hobbit', color: 'from-purple-100 to-purple-50' },
    { id: 'design' as const, label: 'Design', color: 'from-pink-100 to-pink-50' },
    { id: 'novel' as const, label: 'Novel', color: 'from-yellow-100 to-yellow-50', italic: true },
  ];

  return (
    <>
      {/* Logo / Brand */}
      <div className="mb-6 flex-shrink-0">
        <div className="flex items-center gap-3">
          <img src={logoImage} alt="Novel Logo" className="h-12 md:h-14 w-auto object-contain" />
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pr-2 -mr-2">
        {/* Project Dropdown */}
        {projects.length > 0 && (
          <div className="mb-6">
            <div className="text-xs text-gray-500 tracking-wide mb-2 px-2">Projects</div>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full px-4 py-2.5 bg-gradient-to-r from-purple-100 to-pink-50 border border-purple-200/50 rounded-xl shadow-md text-sm text-gray-900 tracking-wide cursor-pointer hover:scale-[1.01] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-300/50 flex items-center justify-between"
              >
                <span className="truncate">{selectedProject?.name || 'Select Project'}</span>
                <ChevronDown
                  className={`w-4 h-4 text-purple-700 transition-transform duration-300 flex-shrink-0 ${isDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-purple-200/50 rounded-xl shadow-xl overflow-hidden z-50">
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => handleSelectProject(project.id)}
                      className={`w-full px-4 py-2.5 text-left text-sm tracking-wide transition-colors ${
                        project.id === selectedProjectId
                          ? 'bg-gradient-to-r from-purple-100 to-pink-50 text-gray-900'
                          : 'text-gray-700 hover:bg-purple-50/50'
                      }`}
                    >
                      <span className="truncate block">{project.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="mb-6">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const isActive = currentView === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavigate(item.id)}
                    className={`
                      w-full text-left px-5 py-3 transition-all duration-300 rounded-2xl
                      ${
                        isActive
                          ? `bg-gradient-to-r ${item.color} text-gray-900 shadow-md transform scale-[1.02]`
                          : 'text-gray-600 hover:bg-gray-50/50 hover:scale-[1.01]'
                      }
                      ${item.italic ? 'italic' : ''}
                    `}
                  >
                    <span className="text-base tracking-wide">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* User Section */}
      <div className="pt-4 border-t border-gray-200/50 flex-shrink-0">
        <button
          onClick={() => handleNavigate('settings')}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-gray-50/50 transition-colors cursor-pointer"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-purple-200 via-pink-200 to-purple-300 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
            <User className="w-5 h-5 text-purple-600" />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="text-sm text-gray-800 tracking-wide truncate">Guest User</div>
            <div className="text-xs text-gray-500 mt-0.5 tracking-wide">プロフィール</div>
          </div>
        </button>
      </div>
    </>
  );
};

export function Sidebar({
  projects,
  selectedProjectId,
  onSelectProject,
  currentView,
  onNavigate,
}: SidebarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectProject = (projectId: string) => {
    onSelectProject(projectId);
    setIsDropdownOpen(false);
    setIsMobileOpen(false);
  };

  const handleNavigate = (view: 'project' | 'hobbit' | 'design' | 'novel' | 'settings') => {
    onNavigate(view);
    setIsMobileOpen(false);
  };

  const sidebarContentProps = {
    projects,
    selectedProjectId,
    selectedProject,
    isDropdownOpen,
    setIsDropdownOpen,
    currentView,
    dropdownRef,
    handleSelectProject,
    handleNavigate,
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="fixed bottom-6 right-6 z-40 md:hidden bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 bg-white/80 backdrop-blur-sm flex-col m-8 px-6 py-6 rounded-3xl shadow-xl border border-white/60 overflow-hidden relative z-10">
        <SidebarContent {...sidebarContentProps} />
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsMobileOpen(false)}
          />

          {/* Drawer */}
          <div className="fixed inset-x-0 bottom-0 z-50 md:hidden animate-slide-up">
            <div className="bg-white/95 backdrop-blur-md rounded-t-3xl shadow-2xl border-t border-gray-200/50 max-h-[85vh] flex flex-col">
              {/* Handle bar */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
              </div>

              {/* Close button */}
              <button
                onClick={() => setIsMobileOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Content */}
              <div className="px-6 py-4 overflow-y-auto flex-1">
                <SidebarContent {...sidebarContentProps} />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
