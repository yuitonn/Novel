import { AuthFeature } from "@/features/auth";
import { AuthLayout } from "@/layouts";
import type { AppRouteObject } from "./types";

/**
 * 認証ルート
 * ログイン、サインアップ等の認証関連ページ
 */
export const authRoutes: AppRouteObject[] = [
  {
    element: <AuthLayout />,
    children: [{ path: "/auth", element: <AuthFeature /> }],
  },
];
