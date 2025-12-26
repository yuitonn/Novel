import { Navigate, useLocation } from "react-router";

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * AuthGuard - 認証ガードコンポーネント
 * 未認証ユーザーを/authへリダイレクト
 * 元のURLをlocation.stateに保存してログイン後のリダイレクトに使用
 *
 * TODO: 認証機能実装時にisAuthenticatedの判定を実装
 */
export function AuthGuard({ children }: AuthGuardProps) {
  const location = useLocation();

  // TODO: 認証状態の判定を実装
  // 現時点では常に認証済みとして扱う（認証機能未実装のため）
  const isAuthenticated = true;

  if (!isAuthenticated) {
    // 元のURLを保存してリダイレクト
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
