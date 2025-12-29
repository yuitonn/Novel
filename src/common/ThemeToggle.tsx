import { useTheme } from "@/hooks/useTheme";
import { Moon, Sun } from "lucide-react";

/**
 * ThemeToggle - ダークモード切り替えトグルスイッチ
 */
export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      aria-label={isDark ? "ライトモードに切り替え" : "ダークモードに切り替え"}
      className={`relative h-7 w-14 cursor-pointer rounded-full transition-colors duration-300 ${
        isDark ? "bg-purple-600" : "bg-gray-300"
      }`}
    >
      <span
        className="absolute flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-md"
        style={{
          top: "4px",
          left: "4px",
          transform: isDark ? "translateX(28px)" : "translateX(0)",
          transition: "transform 300ms ease-in-out",
        }}
      >
        {isDark ? (
          <Moon className="h-3 w-3 text-purple-600" />
        ) : (
          <Sun className="h-3 w-3 text-yellow-500" />
        )}
      </span>
    </button>
  );
}
