import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useState } from "react";

export type SubscriptionType = "monthly" | "lifetime" | "trial";

export function useSettings() {
  const { goToLanding } = useAppNavigation();

  const [name, setName] = useState("田中太郎");
  const [email, setEmail] = useState("tanaka@example.com");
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

  const handleSave = () => {
    console.log("Saving user info:", { name, email });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setName("田中太郎");
    setEmail("tanaka@example.com");
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert("新しいパスワードが一致しません");
      return;
    }
    console.log("Changing password");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordChange(false);
  };

  const handleCancelPasswordChange = () => {
    setShowPasswordChange(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleDeleteAccount = () => {
    console.log("Deleting account");
    goToLanding();
  };

  const handleCancelSubscription = () => {
    console.log("Canceling subscription");
    setShowCancelConfirm(false);
    setSubscriptionType("trial");
  };

  const handleLogout = () => {
    goToLanding();
  };

  return {
    // Profile state
    name,
    setName,
    email,
    setEmail,
    isEditing,
    setIsEditing,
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
    handleLogout,
  };
}
