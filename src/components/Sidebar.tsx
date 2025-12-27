import { useSupabaseAuth } from "@/contexts/AuthContext";
import { useProjects } from "@/features/app/project";
import { useTheme } from "@/hooks/useTheme";
import type { Project } from "@/types";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

const logoImage = "/images/logo.png";

/**
 * URLパスからcurrentViewを判定するフック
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
 * 内部でuseProjectsを使用してプロジェクト一覧を取得
 */
export function Sidebar() {
  const navigate = useNavigate();
  const { projectId: urlProjectId } = useParams();
  const currentView = useCurrentView();
  const { projects, getProjectById } = useProjects();
  const { profile, user } = useSupabaseAuth();
  const { isDark } = useTheme();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedProjectId = urlProjectId || null;
  const selectedProject = getProjectById(selectedProjectId || "");

  const userName = profile?.name || user?.user_metadata?.name || "ゲスト";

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

  const handleSelectProject = (projectId: string) => {
    navigate(`/projects/${projectId}`);
    setIsDropdownOpen(false);
    setIsMobileOpen(false);
  };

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
    userName,
    isDark,
  };

  const desktopSidebarStyle = useMemo(
    () =>
      [
        "relative z-10 m-8 hidden w-72 flex-col overflow-hidden rounded-3xl border px-6 py-6 shadow-xl backdrop-blur-sm md:flex",
        isDark
          ? "border-dark-border bg-dark-sidebar"
          : "border-white/60 bg-white/80",
      ].join(" "),
    [isDark]
  );

  const mobileDrawerStyle = useMemo(
    () =>
      [
        "flex max-h-[85vh] flex-col rounded-t-3xl border-t shadow-2xl backdrop-blur-md",
        isDark
          ? "border-dark-border bg-dark-sidebar/95"
          : "border-gray-200/50 bg-white/95",
      ].join(" "),
    [isDark]
  );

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
      <aside className={desktopSidebarStyle}>
        <SidebarContent {...sidebarContentProps} />
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="animate-slide-up fixed inset-x-0 bottom-0 z-50 md:hidden">
            <div className={mobileDrawerStyle}>
              <div className="flex justify-center pb-2 pt-3">
                <div className="h-1.5 w-12 rounded-full bg-gray-300" />
              </div>
              <button
                onClick={() => setIsMobileOpen(false)}
                className={`absolute right-4 top-4 p-2 transition-colors ${isDark ? "text-gray-400 hover:text-gray-200" : "text-gray-500 hover:text-gray-700"}`}
              >
                <X className="h-6 w-6" />
              </button>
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
  userName: string;
  isDark: boolean;
}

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
  },
];

function SidebarContent({
  projects,
  selectedProjectId,
  selectedProject,
  isDropdownOpen,
  setIsDropdownOpen,
  currentView,
  dropdownRef,
  handleSelectProject,
  handleNavigate,
  userName,
  isDark,
}: SidebarContentProps) {
  const projectLabelStyle = useMemo(
    () =>
      [
        "mb-2 px-2 text-xs tracking-wide",
        isDark ? "text-gray-400" : "text-gray-500",
      ].join(" "),
    [isDark]
  );

  const dropdownButtonStyle = useMemo(
    () =>
      [
        "flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 text-sm tracking-wide shadow-md transition-all duration-300 hover:scale-[1.01] focus:outline-none focus:ring-2",
        isDark
          ? "border-dark-border bg-dark-hover text-dark-text focus:ring-purple-500/50"
          : "border-purple-200/50 bg-gradient-to-r from-purple-100 to-pink-50 text-gray-900 focus:ring-purple-300/50",
      ].join(" "),
    [isDark]
  );

  const dropdownMenuStyle = useMemo(
    () =>
      [
        "absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border shadow-xl backdrop-blur-sm",
        isDark
          ? "border-dark-border bg-dark-sidebar/95"
          : "border-purple-200/50 bg-white/95",
      ].join(" "),
    [isDark]
  );

  const userSectionStyle = useMemo(
    () =>
      [
        "flex-shrink-0 border-t pt-4",
        isDark ? "border-dark-border" : "border-gray-200/50",
      ].join(" "),
    [isDark]
  );

  return (
    <>
      {/* Logo */}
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
            <div className={projectLabelStyle}>Projects</div>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={dropdownButtonStyle}
              >
                <span className="truncate">
                  {selectedProject?.name || "Select Project"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 flex-shrink-0 transition-transform duration-300 ${isDark ? "text-purple-400" : "text-purple-700"} ${isDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isDropdownOpen && (
                <div className={dropdownMenuStyle}>
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => handleSelectProject(project.id)}
                      className={`w-full px-4 py-2.5 text-left text-sm tracking-wide transition-colors ${
                        project.id === selectedProjectId
                          ? isDark
                            ? "bg-dark-hover text-dark-text"
                            : "bg-gradient-to-r from-purple-100 to-pink-50 text-gray-900"
                          : isDark
                            ? "hover:bg-dark-hover text-gray-300"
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
                        ? isDark
                          ? "bg-dark-hover text-dark-text scale-[1.02] transform shadow-md"
                          : `bg-gradient-to-r ${item.color} scale-[1.02] transform text-gray-900 shadow-md`
                        : isDark
                          ? "hover:bg-dark-hover text-gray-400 hover:scale-[1.01]"
                          : "text-gray-600 hover:scale-[1.01] hover:bg-gray-50/50"
                    } `}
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
      <div className={userSectionStyle}>
        <button
          onClick={() => handleNavigate("settings")}
          className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 transition-colors ${isDark ? "hover:bg-dark-hover" : "hover:bg-gray-50/50"}`}
        >
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-200 via-pink-200 to-purple-300 shadow-md">
            <User className="h-5 w-5 text-purple-600" />
          </div>
          <div className="min-w-0 flex-1 text-left">
            <div
              className={`truncate text-sm tracking-wide ${isDark ? "text-dark-text" : "text-gray-800"}`}
            >
              {userName}
            </div>
            <div
              className={`mt-0.5 text-xs tracking-wide ${isDark ? "text-gray-500" : "text-gray-500"}`}
            >
              プロフィール
            </div>
          </div>
        </button>
      </div>
    </>
  );
}
