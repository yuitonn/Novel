import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useNavigate } from "react-router";
import { UserSettingsPage } from "./UserSettingsPage";

/**
 * SettingsPage - 設定ページラッパー
 * /settings でレンダリング
 * Requirements: 6.2
 */
export function SettingsPage() {
  const navigate = useNavigate();
  const { goToLanding } = useAppNavigation();

  return (
    <UserSettingsPage
      onBack={() => navigate("/projects")}
      onLogout={goToLanding}
    />
  );
}
