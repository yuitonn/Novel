import { useThemeContext } from "@/contexts/ThemeContext";

/**
 * テーマ操作用フック
 * ThemeContextのラッパーとして、将来的な拡張に対応
 */
export function useTheme() {
  return useThemeContext();
}
