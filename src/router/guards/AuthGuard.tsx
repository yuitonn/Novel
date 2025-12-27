import { useSupabaseAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation } from "react-router";

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * AuthGuard - 認証ガードコンポーネント
 * 未認証ユーザーを/authへリダイレクト
 * 元のURLをlocation.stateに保存してログイン後のリダイレクトに使用
 */
export function AuthGuard({ children }: AuthGuardProps) {
  const location = useLocation();
  const { user, loading } = useSupabaseAuth();

  // ローディング中はスピナーを表示
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="border-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent" />
      </div>
    );
  }

  // 未認証の場合は/authへリダイレクト
  if (!user) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
