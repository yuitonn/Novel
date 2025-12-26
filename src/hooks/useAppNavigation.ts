import { useLocation, useNavigate, useSearchParams } from "react-router";

/**
 * useAppNavigation - アプリケーション全体のナビゲーションを管理するカスタムフック
 */
export const useAppNavigation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  return {
    /** ランディングページへ遷移 */
    goToLanding: () => navigate("/"),

    /**
     * 認証ページへ遷移
     * @param mode - 'login' または 'signup'
     */
    goToAuth: (mode: "login" | "signup") => navigate(`/auth?mode=${mode}`),

    /** 利用規約ページへ遷移（戻り先を記憶） */
    goToTerms: () => navigate("/terms", { state: { from: location.pathname } }),

    /** プライバシーポリシーページへ遷移（戻り先を記憶） */
    goToPrivacy: () =>
      navigate("/privacy", { state: { from: location.pathname } }),

    /** メインアプリケーションへ遷移 */
    goToApp: () => navigate("/app"),

    /**
     * 前のページへ戻る（履歴または指定先）
     * @param fallback - 戻り先がない場合のフォールバックパス
     */
    goBack: (fallback = "/") => {
      const from = location.state?.from;
      if (from && typeof from === "string") {
        navigate(from);
      } else {
        navigate(fallback);
      }
    },

    /**
     * 認証モードを取得
     * @returns 'login' | 'signup' | 'reset' | null
     */
    getAuthMode: () =>
      searchParams.get("mode") as "login" | "signup" | "reset" | null,
  };
};
