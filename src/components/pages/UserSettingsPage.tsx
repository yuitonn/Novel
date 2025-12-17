import React from "react";
import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  LogOut,
  Trash2,
  Save,
  X,
  CreditCard,
} from "lucide-react";

interface UserSettingsPageProps {
  onBack: () => void;
  onLogout: () => void;
}

export function UserSettingsPage({ onBack, onLogout }: UserSettingsPageProps) {
  const [name, setName] = useState("田中太郎");
  const [email, setEmail] = useState("tanaka@example.com");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [subscriptionType, setSubscriptionType] = useState<
    "monthly" | "lifetime" | "trial"
  >("trial"); // trial, monthly, lifetime
  const [trialDaysLeft, setTrialDaysLeft] = useState(10); // 残りの試用日数

  const handleSave = () => {
    // TODO: Save user information
    console.log("Saving user info:", { name, email });
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert("新しいパスワードが一致しません");
      return;
    }
    // TODO: Change password
    console.log("Changing password");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowPasswordChange(false);
  };

  const handleDeleteAccount = () => {
    // TODO: Delete account
    console.log("Deleting account");
    onLogout();
  };

  const handleCancelSubscription = () => {
    // TODO: Cancel subscription
    console.log("Canceling subscription");
    setShowCancelConfirm(false);
    setSubscriptionType("trial");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-6 md:py-8">
      <div className="container mx-auto max-w-3xl px-4 md:px-8">
        <div className="space-y-4 md:space-y-6">
          {/* Profile Section */}
          <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm md:rounded-3xl md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="flex items-center gap-3 text-xl text-gray-900 md:text-2xl">
                <User className="h-5 w-5 text-purple-600 md:h-6 md:w-6" />
                プロフィール情報
              </h2>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="rounded-xl bg-purple-600 px-4 py-2 text-sm text-white transition-colors hover:bg-purple-700 md:text-base"
                >
                  編集
                </button>
              )}
            </div>

            <div className="space-y-4 md:space-y-5">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm text-gray-700 md:text-base">
                  名前
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!isEditing}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-purple-500 disabled:bg-gray-50 disabled:text-gray-500 md:text-base"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm text-gray-700 md:text-base">
                  メールアドレス
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!isEditing}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-purple-500 disabled:bg-gray-50 disabled:text-gray-500 md:text-base"
                />
              </div>

              {isEditing && (
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSave}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm text-white transition-colors hover:bg-purple-700 md:text-base"
                  >
                    <Save className="h-4 w-4 md:h-5 md:w-5" />
                    保存
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setName("田中太郎");
                      setEmail("tanaka@example.com");
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-200 px-4 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-300 md:text-base"
                  >
                    <X className="h-4 w-4 md:h-5 md:w-5" />
                    キャンセル
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Password Section */}
          <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm md:rounded-3xl md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="flex items-center gap-3 text-xl text-gray-900 md:text-2xl">
                <Lock className="h-5 w-5 text-purple-600 md:h-6 md:w-6" />
                パスワード
              </h2>
              {!showPasswordChange && (
                <button
                  onClick={() => setShowPasswordChange(true)}
                  className="rounded-xl bg-purple-600 px-4 py-2 text-sm text-white transition-colors hover:bg-purple-700 md:text-base"
                >
                  変更
                </button>
              )}
            </div>

            {showPasswordChange ? (
              <div className="space-y-4 md:space-y-5">
                <div>
                  <label className="mb-2 block text-sm text-gray-700 md:text-base">
                    現在のパスワード
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-purple-500 md:text-base"
                    placeholder="現在のパスワードを入力"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-700 md:text-base">
                    新しいパスワード
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-purple-500 md:text-base"
                    placeholder="新しいパスワードを入力"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-700 md:text-base">
                    新しいパスワード（確認）
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-purple-500 md:text-base"
                    placeholder="新しいパスワードを再入力"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handlePasswordChange}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm text-white transition-colors hover:bg-purple-700 md:text-base"
                  >
                    <Save className="h-4 w-4 md:h-5 md:w-5" />
                    保存
                  </button>
                  <button
                    onClick={() => {
                      setShowPasswordChange(false);
                      setCurrentPassword("");
                      setNewPassword("");
                      setConfirmPassword("");
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-200 px-4 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-300 md:text-base"
                  >
                    <X className="h-4 w-4 md:h-5 md:w-5" />
                    キャンセル
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500 md:text-base">
                パスワードを変更する場合は「変更」ボタンをクリックしてください。
              </p>
            )}
          </div>

          {/* Subscription Management Section */}
          <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm md:rounded-3xl md:p-8">
            <h2 className="mb-6 flex items-center gap-3 text-xl text-gray-900 md:text-2xl">
              <CreditCard className="h-5 w-5 text-purple-600 md:h-6 md:w-6" />
              サブスクリプション管理
            </h2>

            {subscriptionType === "trial" && (
              <div className="space-y-4">
                <div className="rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 p-4">
                  <p className="text-sm text-purple-900 md:text-base">
                    <span className="font-semibold">無料トライアル中</span>
                  </p>
                  <p className="mt-1 text-xs text-purple-700 md:text-sm">
                    残り {trialDaysLeft} 日間ご利用いただけます
                  </p>
                </div>
                <p className="text-sm text-gray-600 md:text-base">
                  トライアル期間終了後も引き続きご利用いただくには、サブスクリプションをご購入ください。
                </p>

                {!showCancelConfirm ? (
                  <button
                    onClick={() => setShowCancelConfirm(true)}
                    className="w-full rounded-xl bg-gray-200 px-4 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-300 md:text-base"
                  >
                    トライアルを解約
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <button
                        onClick={handleCancelSubscription}
                        className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm text-white transition-colors hover:bg-red-700 md:text-base"
                      >
                        解約する
                      </button>
                      <button
                        onClick={() => setShowCancelConfirm(false)}
                        className="flex-1 rounded-xl bg-gray-200 px-4 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-300 md:text-base"
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {subscriptionType === "monthly" && (
              <div className="space-y-4">
                <div className="rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-4">
                  <p className="text-sm text-blue-900 md:text-base">
                    <span className="font-semibold">月額プラン</span> - ¥200/月
                  </p>
                  <p className="mt-1 text-xs text-blue-700 md:text-sm">
                    次回更新日: 2025年1月7日
                  </p>
                </div>

                {!showCancelConfirm ? (
                  <button
                    onClick={() => setShowCancelConfirm(true)}
                    className="w-full rounded-xl bg-gray-200 px-4 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-300 md:text-base"
                  >
                    サブスクリプションを解約
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <button
                        onClick={handleCancelSubscription}
                        className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm text-white transition-colors hover:bg-red-700 md:text-base"
                      >
                        解約する
                      </button>
                      <button
                        onClick={() => setShowCancelConfirm(false)}
                        className="flex-1 rounded-xl bg-gray-200 px-4 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-300 md:text-base"
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {subscriptionType === "lifetime" && (
              <div className="rounded-xl border border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50 p-4">
                <p className="text-sm text-yellow-900 md:text-base">
                  <span className="font-semibold">買い切りプラン</span> -
                  ¥3,500（永久利用）
                </p>
                <p className="mt-1 text-xs text-yellow-700 md:text-sm">
                  無期限でご利用いただけます
                </p>
              </div>
            )}
          </div>

          {/* Logout Section */}
          <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm md:rounded-3xl md:p-8">
            <h2 className="mb-4 flex items-center gap-3 text-xl text-gray-900 md:text-2xl">
              <LogOut className="h-5 w-5 text-orange-600 md:h-6 md:w-6" />
              ログアウト
            </h2>
            <p className="mb-4 text-sm text-gray-600 md:text-base">
              アカウントからログアウトします。再度ログインするには、メールアドレスとパスワードが必要です。
            </p>
            <button
              onClick={onLogout}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm text-white transition-colors hover:bg-orange-600 md:text-base"
            >
              <LogOut className="h-4 w-4 md:h-5 md:w-5" />
              ログアウト
            </button>
          </div>

          {/* Danger Zone - Less prominent */}
          <details className="group">
            <summary className="cursor-pointer list-none">
              <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-4 backdrop-blur-sm transition-colors hover:bg-gray-100/80">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trash2 className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      アカウント削除
                    </span>
                  </div>
                  <span className="text-gray-400 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </div>
              </div>
            </summary>

            <div className="mt-3 rounded-xl border border-red-200 bg-red-50/60 p-4 backdrop-blur-sm md:p-5">
              <p className="mb-3 text-xs text-red-700 md:text-sm">
                アカウントを削除すると、すべてのデータが完全に削除され、復元できません。
              </p>

              {!showDeleteConfirm ? (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="w-full rounded-lg border border-red-300 bg-red-100 px-3 py-2 text-xs text-red-700 transition-colors hover:bg-red-200 md:text-sm"
                >
                  アカウントを削除
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-red-800 md:text-sm">
                    本当に削除しますか？
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={handleDeleteAccount}
                      className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs text-white transition-colors hover:bg-red-700 md:text-sm"
                    >
                      削除する
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1 rounded-lg bg-gray-200 px-3 py-2 text-xs text-gray-700 transition-colors hover:bg-gray-300 md:text-sm"
                    >
                      キャンセル
                    </button>
                  </div>
                </div>
              )}
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
