import { MENU_ITEMS } from "../domain";
import type { SidebarNavProps } from "../types";

export function SidebarNav({ currentView, onNavigate }: SidebarNavProps) {
  return (
    <nav className="mb-6">
      <ul className="space-y-2">
        {MENU_ITEMS.map((item) => {
          const isActive = currentView === item.id;
          return (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full rounded-2xl px-5 py-3 text-left transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-r ${item.color} scale-[1.02] transform text-gray-900 shadow-md dark:from-[#3a3055] dark:to-[#3a3055] dark:text-gray-100`
                    : "text-gray-600 hover:scale-[1.01] hover:bg-gray-50/50 dark:text-gray-400 dark:hover:bg-[#3a3055]"
                }`}
              >
                <span className="text-base tracking-wide">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
