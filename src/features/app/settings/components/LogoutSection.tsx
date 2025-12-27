import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "@/hooks/useTheme";
import { Loader2, LogOut, Palette } from "lucide-react";
import { useMemo } from "react";

interface LogoutSectionProps {
  handleLogout: () => void;
  isLoggingOut?: boolean;
}

export function LogoutSection({
  handleLogout,
  isLoggingOut,
}: LogoutSectionProps) {
  const { isDark } = useTheme();

  const containerStyle = useMemo(
    () =>
      [
        "rounded-2xl border p-6 shadow-lg backdrop-blur-sm md:rounded-3xl md:p-8",
        isDark
          ? "border-dark-border bg-dark-sidebar"
          : "border-gray-200 bg-white/80",
      ].join(" "),
    [isDark]
  );

  const titleStyle = useMemo(
    () =>
      [
        "mb-4 flex items-center gap-3 text-xl md:text-2xl",
        isDark ? "text-dark-text" : "text-gray-900",
      ].join(" "),
    [isDark]
  );

  const descriptionStyle = useMemo(
    () =>
      [
        "mb-4 text-sm md:text-base",
        isDark ? "text-gray-400" : "text-gray-600",
      ].join(" "),
    [isDark]
  );

  return (
    <div className={containerStyle}>
      {/* Theme Toggle Section */}
      <div className="mb-6">
        <h3
          className={`mb-3 flex items-center gap-3 text-lg ${isDark ? "text-dark-text" : "text-gray-900"}`}
        >
          <Palette className="h-5 w-5 text-purple-600" />
          テーマ設定
        </h3>
        <div className="flex items-center justify-between">
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            画面の表示モードを切り替えます
          </p>
          <ThemeToggle />
        </div>
      </div>

      <div
        className={`border-t pt-6 ${isDark ? "border-dark-border" : "border-gray-200"}`}
      >
        <h2 className={titleStyle}>
          <LogOut className="h-5 w-5 text-orange-600 md:h-6 md:w-6" />
          ログアウト
        </h2>
        <p className={descriptionStyle}>
          アカウントからログアウトします。再度ログインするには、メールアドレスとパスワードが必要です。
        </p>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm text-white transition-colors hover:bg-orange-600 disabled:opacity-50 md:text-base"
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
