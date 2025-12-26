import {
  DangerZone,
  LogoutSection,
  PasswordSection,
  ProfileSection,
} from "./components";
import { useSettings } from "./hooks/useSettings";

/**
 * SettingsFeature - 設定機能のメインコンポーネント
 */
export function SettingsFeature() {
  const {
    name,
    setName,
    email,
    setEmail,
    isEditing,
    setIsEditing,
    handleSave,
    handleCancelEdit,
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    showPasswordChange,
    setShowPasswordChange,
    handlePasswordChange,
    handleCancelPasswordChange,
    showDeleteConfirm,
    setShowDeleteConfirm,
    handleDeleteAccount,
    handleLogout,
  } = useSettings();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-6 md:py-8">
      <div className="container mx-auto max-w-3xl px-4 md:px-8">
        <div className="space-y-4 md:space-y-6">
          <ProfileSection
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            handleSave={handleSave}
            handleCancelEdit={handleCancelEdit}
          />

          <PasswordSection
            currentPassword={currentPassword}
            setCurrentPassword={setCurrentPassword}
            newPassword={newPassword}
            setNewPassword={setNewPassword}
            confirmPassword={confirmPassword}
            setConfirmPassword={setConfirmPassword}
            showPasswordChange={showPasswordChange}
            setShowPasswordChange={setShowPasswordChange}
            handlePasswordChange={handlePasswordChange}
            handleCancelPasswordChange={handleCancelPasswordChange}
          />

          <LogoutSection handleLogout={handleLogout} />

          <DangerZone
            showDeleteConfirm={showDeleteConfirm}
            setShowDeleteConfirm={setShowDeleteConfirm}
            handleDeleteAccount={handleDeleteAccount}
          />
        </div>
      </div>
    </div>
  );
}
