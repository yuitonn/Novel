import { Navigate, Route, Routes } from "react-router";
import { AuthPage } from "../components/pages/AuthPage";
import { CheckoutPage } from "../components/pages/CheckoutPage";
import { LandingPage } from "../components/pages/LandingPage";
import { MainApp } from "../components/pages/MainApp";
import { PayPayCheckoutPage } from "../components/pages/PayPayCheckoutPage";
import { PricingPage } from "../components/pages/PricingPage";
import { PrivacyPolicyPage } from "../components/pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "../components/pages/TermsOfServicePage";
import { FeatureRouter } from "./FeatureRouter";

/**
 * AppRouter - メインルーター設定
 * 全12ルートを定義し、404リダイレクトを設定
 * Requirements: 1.3, 10.1, 10.2
 */
export const AppRouter = () => {
  return (
    <Routes>
      {/* ランディングページ */}
      <Route path="/" element={<LandingPage />} />

      {/* 認証ページ */}
      <Route path="/auth" element={<AuthPage />} />

      {/* 料金プランページ */}
      <Route path="/pricing" element={<PricingPage />} />

      {/* チェックアウトページ */}
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/checkout/paypay" element={<PayPayCheckoutPage />} />

      {/* 機能紹介ページ（動的ルート） */}
      <Route path="/features/:feature" element={<FeatureRouter />} />

      {/* 法的ページ */}
      <Route path="/terms" element={<TermsOfServicePage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />

      {/* メインアプリケーション */}
      <Route path="/app" element={<MainApp />} />

      {/* 404リダイレクト - 未定義ルートはランディングページへ */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
