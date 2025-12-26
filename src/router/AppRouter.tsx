import {
  AppLayout,
  DesignsPage,
  HobbitsPage,
  NovelsPage,
  ProjectListPage,
  ProjectsPage,
  SettingsPage,
} from "@/pages/app";
import { AuthPage } from "@/pages/auth";
import {
  LandingPage,
  PrivacyPolicyPage,
  TermsOfServicePage,
} from "@/pages/marketing";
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
