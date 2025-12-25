import type { AppDataContext } from "@/pages/AppLayout";
import { useOutletContext } from "react-router";

/**
 * useAppData - AppLayoutのOutletContextからデータを取得するフック
 * 子ルートコンポーネントで使用
 */
export const useAppData = () => useOutletContext<AppDataContext>();
