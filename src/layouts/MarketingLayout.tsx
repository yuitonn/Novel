import { Outlet } from "react-router";

/**
 * MarketingLayout - マーケティングページ用レイアウト
 * ランディング、料金、利用規約等の公開ページで使用
 */
export function MarketingLayout() {
  return (
    <div className="min-h-screen">
      <Outlet />
    </div>
  );
}
