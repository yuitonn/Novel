import {
  DangerZone,
  FeedbackSection,
  LogoutSection,
  ProfileSection,
} from "./components";
import {
  useAccountDelete,
  useLogout,
  useProfileEdit,
} from "./hooks/useSettings";

/**
 * SettingsFeature - 設定機能のメインコンポーネント
 */
export function SettingsFeature() {
  const {
    form,
    email,
    isEditing,
    isSaving,
    handleSave,
    handleCancel,
    startEditing,
  } = useProfileEdit();

  const { showConfirm, isDeleting, handleDelete, openConfirm, closeConfirm } =
    useAccountDelete();

  const { isLoggingOut, handleLogout } = useLogout();

  return (
    <div className="h-full overflow-y-auto p-4 md:p-10">
      <div className="mx-auto max-w-3xl">
        <div className="space-y-4 md:space-y-6">
          <ProfileSection
            form={form}
            email={email}
            isEditing={isEditing}
            setIsEditing={startEditing}
            isSaving={isSaving}
            onSave={handleSave}
            onCancel={handleCancel}
          />

          <FeedbackSection />

          <LogoutSection
            handleLogout={handleLogout}
            isLoggingOut={isLoggingOut}
          />

          <DangerZone
            showDeleteConfirm={showConfirm}
            setShowDeleteConfirm={openConfirm}
            handleDeleteAccount={handleDelete}
            isDeleting={isDeleting}
            onCloseConfirm={closeConfirm}
          />
        </div>
      </div>
    </div>
  );
}
