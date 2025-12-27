import { Outlet } from "react-router";

/**
 * AuthLayout - 認証ページ用レイアウト
 * ログイン、サインアップ等の認証関連ページで使用
 */
export function AuthLayout() {
  return (
    <div className="min-h-screen bg-white">
      <Outlet />
    </div>
  );
}
