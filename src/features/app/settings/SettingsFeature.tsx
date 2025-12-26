import { DangerZone, LogoutSection, ProfileSection } from "./components";
import { useSettings } from "./hooks/useSettings";

/**
 * SettingsFeature - 設定機能のメインコンポーネント
 */
export function SettingsFeature() {
  const {
    name,
    setName,
    email,
    isEditing,
    setIsEditing,
    handleSave,
    handleCancelEdit,
    showDeleteConfirm,
    setShowDeleteConfirm,
    handleDeleteAccount,
    isDeleting,
    handleLogout,
    isLoggingOut,
  } = useSettings();

  return (
    <div className="h-full overflow-y-auto p-4 md:p-10">
      <div className="mx-auto max-w-3xl">
        <div className="space-y-4 md:space-y-6">
          <ProfileSection
            name={name}
            setName={setName}
            email={email}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            handleSave={handleSave}
            handleCancelEdit={handleCancelEdit}
          />

          <LogoutSection
            handleLogout={handleLogout}
            isLoggingOut={isLoggingOut}
          />

          <DangerZone
            showDeleteConfirm={showDeleteConfirm}
            setShowDeleteConfirm={setShowDeleteConfirm}
            handleDeleteAccount={handleDeleteAccount}
            isDeleting={isDeleting}
          />
        </div>
      </div>
    </div>
  );
}
