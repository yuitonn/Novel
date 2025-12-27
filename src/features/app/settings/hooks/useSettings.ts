import { userApi } from "@/api/supabaseApi";
import { useSupabaseAuth } from "@/contexts/AuthContext";
import { authApi } from "@/features/auth/api/authApi";
import { useAppNavigation } from "@/hooks/useAppNavigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const profileSchema = z.object({
  name: z.string().min(1, "名前を入力してください"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export function useSettings() {
  const { goToLanding } = useAppNavigation();
  const { user, session, profile, setProfile } = useSupabaseAuth();

  // プロフィール編集フォーム
  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    values: { name: profile?.name || user?.user_metadata?.name || "" },
  });

  // UIステート
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleSave = async (data: ProfileFormData) => {
    if (!user) return;

    setIsSaving(true);
    try {
      await userApi.update(user.id, { name: data.name.trim() });
      if (profile) {
        setProfile({ ...profile, name: data.name.trim() });
      }
      toast.success("プロフィールを更新しました");
      setIsEditing(false);
    } catch (error) {
      console.error("Profile update error:", error);
      toast.error("プロフィールの更新に失敗しました");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    profileForm.reset();
  };

  const handleDeleteAccount = async () => {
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

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      setProfile(null);
      await authApi.signOut();
      toast.success("ログアウトしました");
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/";
    }
  };

  return {
    // Profile
    profileForm,
    email: profile?.email || user?.email || "",
    isEditing,
    setIsEditing,
    isSaving,
    handleSave,
    handleCancelEdit,

    // Account actions
    showDeleteConfirm,
    setShowDeleteConfirm,
    handleDeleteAccount,
    isDeleting,
    handleLogout,
    isLoggingOut,
  };
}
