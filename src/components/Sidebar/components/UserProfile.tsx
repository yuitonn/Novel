import { User } from "lucide-react";
import type { UserProfileProps } from "../types";

export function UserProfile({ userName, onNavigate }: UserProfileProps) {
  return (
    <div className="flex-shrink-0 border-t border-gray-200/50 pt-4 dark:border-[#3d3358]">
      <button
        onClick={() => onNavigate("settings")}
        className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-gray-50/50 dark:hover:bg-[#3a3055]"
      >
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-200 via-pink-200 to-purple-300 shadow-md">
          <User className="h-5 w-5 text-purple-600" />
        </div>
        <div className="min-w-0 flex-1 text-left">
          <div className="truncate text-sm tracking-wide text-gray-800 dark:text-gray-100">
            {userName}
          </div>
          <div className="mt-0.5 text-xs tracking-wide text-gray-500">
            プロフィール
          </div>
        </div>
      </button>
    </div>
  );
}
