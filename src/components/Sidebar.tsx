import type { Project } from "@/types";
import { ChevronDown, Menu, User, X } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

// 画像パスを定数として定義（ローカル開発用）
const logoImage = "/images/logo.png";

interface SidebarProps {
  projects: Project[];
  selectedProjectId?: string | null;
}

interface SidebarContentProps {
  projects: Project[];
  selectedProjectId: string | null;
  selectedProject: Project | undefined;
  isDropdownOpen: boolean;
  setIsDropdownOpen: (open: boolean) => void;
  currentView: "project" | "hobbit" | "design" | "novel" | "settings";
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  handleSelectProject: (projectId: string) => void;
  handleNavigate: (
    view: "project" | "hobbit" | "design" | "novel" | "settings"
  ) => void;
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
    {
      id: "project" as const,
      label: "Projector",
      color: "from-blue-100 to-blue-50",
    },
    {
      id: "hobbit" as const,
      label: "Hobbit",
      color: "from-purple-100 to-purple-50",
    },
    {
      id: "design" as const,
      label: "Design",
      color: "from-pink-100 to-pink-50",
    },
    {
      id: "novel" as const,
      label: "Novel",
      color: "from-yellow-100 to-yellow-50",
      italic: true,
    },
  ];

  return (
    <>
      {/* Logo / Brand */}
      <div className="mb-6 flex-shrink-0">
        <div className="flex items-center gap-3">
          <img
            src={logoImage}
            alt="Novel Logo"
            className="h-12 w-auto object-contain md:h-14"
          />
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="-mr-2 flex-1 overflow-y-auto pr-2">
        {/* Project Dropdown */}
        {projects.length > 0 && (
          <div className="mb-6">
            <div className="mb-2 px-2 text-xs tracking-wide text-gray-500">
              Projects
            </div>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-purple-200/50 bg-gradient-to-r from-purple-100 to-pink-50 px-4 py-2.5 text-sm tracking-wide text-gray-900 shadow-md transition-all duration-300 hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-purple-300/50"
              >
                <span className="truncate">
                  {selectedProject?.name || "Select Project"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 flex-shrink-0 text-purple-700 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-purple-200/50 bg-white/95 shadow-xl backdrop-blur-sm">
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => handleSelectProject(project.id)}
                      className={`w-full px-4 py-2.5 text-left text-sm tracking-wide transition-colors ${
                        project.id === selectedProjectId
                          ? "bg-gradient-to-r from-purple-100 to-pink-50 text-gray-900"
                          : "text-gray-700 hover:bg-purple-50/50"
                      }`}
                    >
                      <span className="block truncate">{project.name}</span>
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
                    className={`w-full rounded-2xl px-5 py-3 text-left transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-r ${item.color} scale-[1.02] transform text-gray-900 shadow-md`
                        : "text-gray-600 hover:scale-[1.01] hover:bg-gray-50/50"
                    } ${item.italic ? "italic" : ""} `}
                  >
                    <span className="text-base tracking-wide">
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* User Section */}
      <div className="flex-shrink-0 border-t border-gray-200/50 pt-4">
        <button
          onClick={() => handleNavigate("settings")}
          className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-gray-50/50"
        >
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-200 via-pink-200 to-purple-300 shadow-md">
            <User className="h-5 w-5 text-purple-600" />
          </div>
          <div className="min-w-0 flex-1 text-left">
            <div className="truncate text-sm tracking-wide text-gray-800">
              Guest User
            </div>
            <div className="mt-0.5 text-xs tracking-wide text-gray-500">
              プロフィール
            </div>
          </div>
        </button>
      </div>
    </>
  );
};

/**
 * URLパスからcurrentViewを判定するフック
 * Requirements: 7.3
 */
function useCurrentView():
  | "project"
  | "hobbit"
  | "design"
  | "novel"
  | "settings" {
  const location = useLocation();
  const path = location.pathname;

  return useMemo(() => {
    if (path.includes("/settings")) return "settings";
    if (path.includes("/novels")) return "novel";
    if (path.includes("/hobbits")) return "hobbit";
    if (path.includes("/designs")) return "design";
    return "project";
  }, [path]);
}

/**
 * Sidebar - サイドバーコンポーネント
 * URLベースのナビゲーションを使用
 * Requirements: 7.1, 7.2, 7.3
 */
export function Sidebar({
  projects,
  selectedProjectId: propSelectedProjectId,
}: SidebarProps) {
  const navigate = useNavigate();
  const { projectId: urlProjectId } = useParams();
  const currentView = useCurrentView();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // URLパラメータまたはpropsからprojectIdを取得
  const selectedProjectId = urlProjectId || propSelectedProjectId || null;
  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /**
   * プロジェクト選択時のハンドラ
   * URLを更新してナビゲート
   */
  const handleSelectProject = (projectId: string) => {
    navigate(`/projects/${projectId}`);
    setIsDropdownOpen(false);
    setIsMobileOpen(false);
  };

  /**
   * ビュー切り替え時のハンドラ
   * URLベースでナビゲート
   * Requirements: 7.1, 7.2
   */
  const handleNavigate = (
    view: "project" | "hobbit" | "design" | "novel" | "settings"
  ) => {
    switch (view) {
      case "project":
        navigate(
          selectedProjectId ? `/projects/${selectedProjectId}` : "/projects"
        );
        break;
      case "hobbit":
        if (selectedProjectId) {
          navigate(`/projects/${selectedProjectId}/hobbits`);
        } else {
          navigate("/projects");
        }
        break;
      case "design":
        if (selectedProjectId) {
          navigate(`/projects/${selectedProjectId}/designs`);
        } else {
          navigate("/projects");
        }
        break;
      case "novel":
        if (selectedProjectId) {
          navigate(`/projects/${selectedProjectId}/novels`);
        } else {
          navigate("/projects");
        }
        break;
      case "settings":
        navigate("/settings");
        break;
    }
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
        className="fixed bottom-6 right-6 z-40 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white shadow-2xl transition-transform hover:scale-110 md:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Desktop Sidebar */}
      <aside className="relative z-10 m-8 hidden w-72 flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/80 px-6 py-6 shadow-xl backdrop-blur-sm md:flex">
        <SidebarContent {...sidebarContentProps} />
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileOpen(false)}
          />

          {/* Drawer */}
          <div className="animate-slide-up fixed inset-x-0 bottom-0 z-50 md:hidden">
            <div className="flex max-h-[85vh] flex-col rounded-t-3xl border-t border-gray-200/50 bg-white/95 shadow-2xl backdrop-blur-md">
              {/* Handle bar */}
              <div className="flex justify-center pb-2 pt-3">
                <div className="h-1.5 w-12 rounded-full bg-gray-300" />
              </div>

              {/* Close button */}
              <button
                onClick={() => setIsMobileOpen(false)}
                className="absolute right-4 top-4 p-2 text-gray-500 transition-colors hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Content */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <SidebarContent {...sidebarContentProps} />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
