import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "./routes";

/**
 * ルーターインスタンス
 * createBrowserRouterでData Mode対応
 */
const router = createBrowserRouter(routes);

/**
 * AppRouter - メインルーター設定
 * React Router v7 Data Mode（createBrowserRouter + RouterProvider）
 */
export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
