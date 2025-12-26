import type { RouteObject } from "react-router";

/**
 * AppRouteObject - アプリケーション用ルート定義型
 * React Router v7のRouteObjectを拡張し、将来のloader/action対応を含む
 */
export type AppRouteObject = RouteObject & {
  // 将来のData Mode対応用
  loader?: () => Promise<unknown>;
  action?: (args: { request: Request }) => Promise<unknown>;
};
