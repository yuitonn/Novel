import { useLocation, useNavigate, useSearchParams } from "react-router";

/**
 * useAppNavigation - アプリケーション全体のナビゲーションを管理するカスタムフック
 */
export const useAppNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  return {
    /** ランディングページへ遷移 */
    goToLanding: () => navigate("/"),

    /** ログインページへ遷移 */
    goToLogin: () => navigate("/auth/login"),

    /** サインアップページへ遷移 */
    goToSignup: () => navigate("/auth/signup"),

    /** 利用規約ページへ遷移（戻り先を記憶） */
    goToTerms: () => navigate("/terms", { state: { from: location.pathname } }),

    /** プライバシーポリシーページへ遷移（戻り先を記憶） */
    goToPrivacy: () =>
      navigate("/privacy", { state: { from: location.pathname } }),

    /** 料金プランページへ遷移 */
    goToPricing: () => navigate("/pricing"),

    /** チェックアウトページへ遷移 */
    goToCheckout: (plan: "monthly" | "lifetime", method: "card" | "paypay") =>
      navigate(`/checkout/${method}?plan=${plan}`),

    /** URLからプランを取得 */
    getPlan: () => searchParams.get("plan") as "monthly" | "lifetime" | null,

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
  };
};
