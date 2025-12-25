import { useLocation, useNavigate, useSearchParams } from "react-router";

/**
 * useAppNavigation - アプリケーション全体のナビゲーションを管理するカスタムフック
 * Requirements: 9.1, 9.2, 9.3
 */
export const useAppNavigation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  return {
    /**
     * ランディングページへ遷移
     * Requirements: 2.1, 3.6, 4.4, 8.2
     */
    goToLanding: () => navigate("/"),

    /**
     * 認証ページへ遷移
     * Requirements: 2.2, 2.3, 6.6
     * @param mode - 'login' または 'signup'
     */
    goToAuth: (mode: "login" | "signup") => navigate(`/auth?mode=${mode}`),

    /**
     * 料金プランページへ遷移
     * Requirements: 3.5
     */
    goToPricing: () => navigate("/pricing"),

    /**
     * チェックアウトページへ遷移
     * Requirements: 4.2, 4.3, 9.1
     * @param plan - 'monthly' または 'lifetime'
     * @param method - 'card' または 'paypay'
     */
    goToCheckout: (
      plan: "monthly" | "lifetime",
      method: "card" | "paypay" = "card"
    ) => {
      const path = method === "paypay" ? "/checkout/paypay" : "/checkout";
      navigate(`${path}?plan=${plan}`);
    },

    /**
     * 機能紹介ページへ遷移
     * Requirements: 2.4
     * @param feature - 機能名 (projector, hobbit, design, novel)
     */
    goToFeature: (feature: string) => navigate(`/features/${feature}`),

    /**
     * 利用規約ページへ遷移（戻り先を記憶）
     * Requirements: 7.1, 9.3
     */
    goToTerms: () => navigate("/terms", { state: { from: location.pathname } }),

    /**
     * プライバシーポリシーページへ遷移（戻り先を記憶）
     * Requirements: 7.2, 9.3
     */
    goToPrivacy: () =>
      navigate("/privacy", { state: { from: location.pathname } }),

    /**
     * メインアプリケーションへ遷移
     * Requirements: 3.4, 5.4
     */
    goToApp: () => navigate("/app"),

    /**
     * 前のページへ戻る（履歴または指定先）
     * Requirements: 7.3, 7.4, 9.3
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
     * Requirements: 3.2, 3.3
     * @returns 'login' | 'signup' | null
     */
    getAuthMode: () => searchParams.get("mode") as "login" | "signup" | null,

    /**
     * プラン情報を取得
     * Requirements: 5.3, 9.1
     * @returns 'monthly' | 'lifetime' | null
     */
    getPlan: () => searchParams.get("plan") as "monthly" | "lifetime" | null,
  };
};
