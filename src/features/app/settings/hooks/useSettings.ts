import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useSupabaseAuth } from "@/lib/auth-context";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export type SubscriptionType = "monthly" | "lifetime" | "trial";

export function useSettings() {
  const { goToLanding } = useAppNavigation();
  const { user, profile, signOut, updateProfile, deleteAccount } =
    useSupabaseAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [subscriptionType, setSubscriptionType] =
    useState<SubscriptionType>("trial");
  const [trialDaysLeft] = useState(10);
  const [isSaving, setIsSaving] = useState(false);

  // プロフィール情報を初期化
  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
    } else if (user) {
      setEmail(user.email || "");
      setName(user.user_metadata?.name || "");
    }
  }, [profile, user]);

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error("名前を入力してください");
      return;
    }

    setIsSaving(true);
    try {
      await updateProfile({ name: name.trim() });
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
    // 元の値に戻す
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
    }
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      toast.error("新しいパスワードが一致しません");
      return;
    }
    // TODO: Supabaseでパスワード変更を実装
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordChange(false);
    toast.success("パスワードを変更しました");
  };

  const handleCancelPasswordChange = () => {
    setShowPasswordChange(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      await deleteAccount();
      toast.success("アカウントを削除しました");
      goToLanding();
    } catch (error) {
      console.error("Delete account error:", error);
      toast.error("アカウントの削除に失敗しました");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelSubscription = () => {
    setShowCancelConfirm(false);
    setSubscriptionType("trial");
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await signOut();
      toast.success("ログアウトしました");
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
      // エラーでも強制的にログアウト
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/";
    }
  };

  return {
    // Profile state
    name,
    setName,
    email,
    setEmail,
    isEditing,
    setIsEditing,
    isSaving,
    handleSave,
    handleCancelEdit,

    // Password state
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

    // Subscription state
    subscriptionType,
    trialDaysLeft,
    showCancelConfirm,
    setShowCancelConfirm,
    handleCancelSubscription,

    // Account actions
    showDeleteConfirm,
    setShowDeleteConfirm,
    handleDeleteAccount,
    isDeleting,
    handleLogout,
    isLoggingOut,
  };
}
