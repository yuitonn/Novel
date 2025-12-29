import { useSupabaseAuth } from "@/contexts/AuthContext";
import { useProjects } from "@/features/app/project";
import { useTheme } from "@/hooks/useTheme";
import { X as CloseIcon, Menu } from "lucide-react";
import { SidebarContent } from "./components/SidebarContent";
import { useCurrentView, useSidebarState } from "./hooks";

export function Sidebar() {
  const currentView = useCurrentView();
  const { projects } = useProjects();
  const { profile, user } = useSupabaseAuth();
  const { isDark } = useTheme();

  const {
    selectedProjectId,
    isMobileOpen,
    handleNavigate,
    handleSelectProject,
    openMobile,
    closeMobile,
  } = useSidebarState();

  const userName = profile?.name || user?.user_metadata?.name || "ゲスト";

  const contentProps = {
    projects,
    selectedProjectId,
    currentView,
    onNavigate: handleNavigate,
    onSelectProject: handleSelectProject,
    userName,
    isDark,
  };

  return (
    <>
      <button
        onClick={openMobile}
        className="fixed right-6 bottom-6 z-40 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white shadow-2xl transition-transform hover:scale-110 md:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>

      <aside className="relative z-10 m-8 hidden w-72 flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/80 px-6 py-6 shadow-xl backdrop-blur-sm md:flex dark:border-[#3d3358] dark:bg-[#252035]">
        <SidebarContent {...contentProps} />
      </aside>

      {isMobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={closeMobile}
          />
          <div className="animate-slide-up fixed inset-x-0 bottom-0 z-50 md:hidden">
            <div className="flex max-h-[85vh] flex-col rounded-t-3xl border-t border-gray-200/50 bg-white/95 shadow-2xl backdrop-blur-md dark:border-[#3d3358] dark:bg-[#252035]/95">
              <div className="flex justify-center pt-3 pb-2">
                <div className="h-1.5 w-12 rounded-full bg-gray-300" />
              </div>
              <button
                onClick={closeMobile}
                className="absolute top-4 right-4 p-2 text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <SidebarContent {...contentProps} />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
