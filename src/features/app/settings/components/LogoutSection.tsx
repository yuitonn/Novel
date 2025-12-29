import { ThemeToggle } from "@/components/ThemeToggle";
import { Loader2, LogOut, Palette } from "lucide-react";

interface LogoutSectionProps {
  handleLogout: () => void;
  isLoggingOut?: boolean;
}

export function LogoutSection({
  handleLogout,
  isLoggingOut,
}: LogoutSectionProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm md:rounded-3xl md:p-8 dark:border-[#3d3358] dark:bg-[#252035]">
      <div className="mb-6">
        <h3 className="mb-3 flex items-center gap-3 text-lg text-gray-900 dark:text-gray-100">
          <Palette className="h-5 w-5 text-purple-600" />
          テーマ設定
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            画面の表示モードを切り替えます
          </p>
          <ThemeToggle />
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6 dark:border-[#3d3358]">
        <h2 className="mb-4 flex items-center gap-3 text-xl text-gray-900 md:text-2xl dark:text-gray-100">
          <LogOut className="h-5 w-5 text-orange-600 md:h-6 md:w-6 dark:text-purple-400" />
          ログアウト
        </h2>
        <p className="mb-4 text-sm text-gray-600 md:text-base dark:text-gray-400">
          アカウントからログアウトします。再度ログインするには、メールアドレスとパスワードが必要です。
        </p>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-400 px-4 py-3 text-sm text-white shadow-md transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 md:text-base dark:from-purple-600 dark:to-purple-500"
        >
          {isLoggingOut ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin md:h-5 md:w-5" />
              ログアウト中...
            </>
          ) : (
            <>
              <LogOut className="h-4 w-4 md:h-5 md:w-5" />
              ログアウト
            </>
          )}
        </button>
      </div>
    </div>
  );
}
