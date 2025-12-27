import { Navigate } from "react-router";
import { appRoutes } from "./app";
import { authRoutes } from "./auth";
import { marketingRoutes } from "./marketing";
import type { AppRouteObject } from "./types";

/**
 * 全ルートの結合
 * Marketing → Auth → App の順で定義
 */
export const routes: AppRouteObject[] = [
  ...marketingRoutes,
  ...authRoutes,
  ...appRoutes,
  // Catch-all: 不明なURLは/へリダイレクト
  { path: "*", element: <Navigate to="/" replace /> },
];

export type { AppRouteObject } from "./types";
