import { DesignFeature } from "@/features/app/design";
import { HobbitFeature } from "@/features/app/hobbit";
import { NovelFeature } from "@/features/app/novel";
import { ProjectFeature, ProjectListFeature } from "@/features/app/project";
import { SettingsFeature } from "@/features/app/settings";
import { AppLayout } from "@/layouts";
import { Navigate } from "react-router";
import { AuthGuard } from "../guards/AuthGuard";
import type { AppRouteObject } from "./types";

/**
 * アプリルート（認証必要）
 * プロジェクト、Hobbit、Design、Novel、設定等の認証済みユーザー向けページ
 */
export const appRoutes: AppRouteObject[] = [
  {
    element: (
      <AuthGuard>
        <AppLayout />
      </AuthGuard>
    ),
    children: [
      { path: "/projects", element: <ProjectListFeature /> },
      { path: "/projects/:projectId", element: <ProjectFeature /> },
      { path: "/projects/:projectId/hobbits", element: <HobbitFeature /> },
      {
        path: "/projects/:projectId/hobbits/:hobbitId",
        element: <HobbitFeature />,
      },
      { path: "/projects/:projectId/designs", element: <DesignFeature /> },
      { path: "/projects/:projectId/novels", element: <NovelFeature /> },
      {
        path: "/projects/:projectId/novels/:novelId",
        element: <NovelFeature />,
      },
      { path: "/settings", element: <SettingsFeature /> },
    ],
  },
  // リダイレクト
  { path: "/app", element: <Navigate to="/projects" replace /> },
];
