import { AppLayout } from "@/pages/AppLayout";
import { AuthPage } from "@/pages/AuthPage";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { DesignsPage } from "@/pages/DesignsPage";
import { HobbitsPage } from "@/pages/HobbitsPage";
import { LandingPage } from "@/pages/LandingPage";
import { NovelsPage } from "@/pages/NovelsPage";
import { PayPayCheckoutPage } from "@/pages/PayPayCheckoutPage";
import { PricingPage } from "@/pages/PricingPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { ProjectListPage } from "@/pages/ProjectListPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { TermsOfServicePage } from "@/pages/TermsOfServicePage";
import { Navigate, Route, Routes } from "react-router";
import { FeatureRouter } from "./FeatureRouter";

/**
 * AppRouter - メインルーター設定
 * ネストルートでアプリケーション内のナビゲーションを管理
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

      {/* アプリケーション - ネストルート */}
      <Route element={<AppLayout />}>
        {/* プロジェクト */}
        <Route path="/projects" element={<ProjectListPage />} />
        <Route path="/projects/:projectId" element={<ProjectsPage />} />

        {/* Hobbit */}
        <Route path="/projects/:projectId/hobbits" element={<HobbitsPage />} />
        <Route
          path="/projects/:projectId/hobbits/:hobbitId"
          element={<HobbitsPage />}
        />

        {/* Design */}
        <Route path="/projects/:projectId/designs" element={<DesignsPage />} />

        {/* Novel */}
        <Route path="/projects/:projectId/novels" element={<NovelsPage />} />
        <Route
          path="/projects/:projectId/novels/:novelId"
          element={<NovelsPage />}
        />

        {/* 設定 */}
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* 後方互換性: /app → /projects へリダイレクト */}
      <Route path="/app" element={<Navigate to="/projects" replace />} />

      {/* 404リダイレクト - 未定義ルートはランディングページへ */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
