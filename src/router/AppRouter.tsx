import { AppLayout } from "@/pages/AppLayout";
import { AuthPage } from "@/pages/AuthPage";
import { DesignsPage } from "@/pages/DesignsPage";
import { HobbitsPage } from "@/pages/HobbitsPage";
import { LandingPage } from "@/pages/LandingPage";
import { NovelsPage } from "@/pages/NovelsPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { ProjectListPage } from "@/pages/ProjectListPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { TermsOfServicePage } from "@/pages/TermsOfServicePage";
import { Navigate, Route, Routes } from "react-router";

/**
 * AppRouter - メインルーター設定
 */
export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/terms" element={<TermsOfServicePage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />

      <Route element={<AppLayout />}>
        <Route path="/projects" element={<ProjectListPage />} />
        <Route path="/projects/:projectId" element={<ProjectsPage />} />
        <Route path="/projects/:projectId/hobbits" element={<HobbitsPage />} />
        <Route
          path="/projects/:projectId/hobbits/:hobbitId"
          element={<HobbitsPage />}
        />
        <Route path="/projects/:projectId/designs" element={<DesignsPage />} />
        <Route path="/projects/:projectId/novels" element={<NovelsPage />} />
        <Route
          path="/projects/:projectId/novels/:novelId"
          element={<NovelsPage />}
        />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="/app" element={<Navigate to="/projects" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
