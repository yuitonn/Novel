import { useSupabaseAuth } from "@/contexts/AuthContext";
import { authApi } from "@/features/auth/api/authApi";
import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useState } from "react";
import { toast } from "sonner";

/**
 * useAccountDelete - アカウント削除ロジック
 */
export function useAccountDelete() {
  const { goToLanding } = useAppNavigation();
  const { user, session, setProfile } = useSupabaseAuth();

  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!user) return;

    setIsDeleting(true);
    try {
      const accessToken = await authApi.getAccessToken(session?.access_token);
      await authApi.deleteAccount(accessToken);
      setProfile(null);
      toast.success("アカウントを削除しました");
      goToLanding();
    } catch (error) {
      console.error("Delete account error:", error);
      toast.error("アカウントの削除に失敗しました");
    } finally {
      setIsDeleting(false);
    }
  };

  const openConfirm = () => setShowConfirm(true);
  const closeConfirm = () => setShowConfirm(false);

  return {
    showConfirm,
    isDeleting,
    handleDelete,
    openConfirm,
    closeConfirm,
  };
}
