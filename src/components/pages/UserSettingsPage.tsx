import React from 'react';
import { useState } from 'react';
import { User, Mail, Lock, LogOut, Trash2, Save, X, CreditCard } from 'lucide-react';

interface UserSettingsPageProps {
  onBack: () => void;
  onLogout: () => void;
}

export function UserSettingsPage({ onBack, onLogout }: UserSettingsPageProps) {
  const [name, setName] = useState('田中太郎');
  const [email, setEmail] = useState('tanaka@example.com');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [subscriptionType, setSubscriptionType] = useState<'monthly' | 'lifetime' | 'trial'>(
    'trial'
  ); // trial, monthly, lifetime
  const [trialDaysLeft, setTrialDaysLeft] = useState(10); // 残りの試用日数

  const handleSave = () => {
    // TODO: Save user information
    console.log('Saving user info:', { name, email });
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert('新しいパスワードが一致しません');
      return;
    }
    // TODO: Change password
    console.log('Changing password');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPasswordChange(false);
  };

  const handleDeleteAccount = () => {
    // TODO: Delete account
    console.log('Deleting account');
    onLogout();
  };

  const handleCancelSubscription = () => {
    // TODO: Cancel subscription
    console.log('Canceling subscription');
    setShowCancelConfirm(false);
    setSubscriptionType('trial');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-6 md:py-8">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <div className="space-y-4 md:space-y-6">
          {/* Profile Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl text-gray-900 flex items-center gap-3">
                <User className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
                プロフィール情報
              </h2>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors text-sm md:text-base"
                >
                  編集
                </button>
              )}
            </div>

            <div className="space-y-4 md:space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm md:text-base text-gray-700 mb-2">名前</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 text-sm md:text-base"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm md:text-base text-gray-700 mb-2">
                  メールアドレス
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 text-sm md:text-base"
                />
              </div>

              {isEditing && (
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
                  >
                    <Save className="w-4 h-4 md:w-5 md:h-5" />
                    保存
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setName('田中太郎');
                      setEmail('tanaka@example.com');
                    }}
                    className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
                  >
                    <X className="w-4 h-4 md:w-5 md:h-5" />
                    キャンセル
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Password Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl text-gray-900 flex items-center gap-3">
                <Lock className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
                パスワード
              </h2>
              {!showPasswordChange && (
                <button
                  onClick={() => setShowPasswordChange(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors text-sm md:text-base"
                >
                  変更
                </button>
              )}
            </div>

            {showPasswordChange ? (
              <div className="space-y-4 md:space-y-5">
                <div>
                  <label className="block text-sm md:text-base text-gray-700 mb-2">
                    現在のパスワード
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm md:text-base"
                    placeholder="現在のパスワードを入力"
                  />
                </div>

                <div>
                  <label className="block text-sm md:text-base text-gray-700 mb-2">
                    新しいパスワード
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm md:text-base"
                    placeholder="新しいパスワードを入力"
                  />
                </div>

                <div>
                  <label className="block text-sm md:text-base text-gray-700 mb-2">
                    新しいパスワード（確認）
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm md:text-base"
                    placeholder="新しいパスワードを再入力"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handlePasswordChange}
                    className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
                  >
                    <Save className="w-4 h-4 md:w-5 md:h-5" />
                    保存
                  </button>
                  <button
                    onClick={() => {
                      setShowPasswordChange(false);
                      setCurrentPassword('');
                      setNewPassword('');
                      setConfirmPassword('');
                    }}
                    className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
                  >
                    <X className="w-4 h-4 md:w-5 md:h-5" />
                    キャンセル
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm md:text-base text-gray-500">
                パスワードを変更する場合は「変更」ボタンをクリックしてください。
              </p>
            )}
          </div>

          {/* Subscription Management Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200 shadow-lg">
            <h2 className="text-xl md:text-2xl text-gray-900 flex items-center gap-3 mb-6">
              <CreditCard className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
              サブスクリプション管理
            </h2>

            {subscriptionType === 'trial' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                  <p className="text-sm md:text-base text-purple-900">
                    <span className="font-semibold">無料トライアル中</span>
                  </p>
                  <p className="text-xs md:text-sm text-purple-700 mt-1">
                    残り {trialDaysLeft} 日間ご利用いただけます
                  </p>
                </div>
                <p className="text-sm md:text-base text-gray-600">
                  トライアル期間終了後も引き続きご利用いただくには、サブスクリプションをご購入ください。
                </p>

                {!showCancelConfirm ? (
                  <button
                    onClick={() => setShowCancelConfirm(true)}
                    className="w-full px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors text-sm md:text-base"
                  >
                    トライアルを解約
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <button
                        onClick={handleCancelSubscription}
                        className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors text-sm md:text-base"
                      >
                        解約する
                      </button>
                      <button
                        onClick={() => setShowCancelConfirm(false)}
                        className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors text-sm md:text-base"
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {subscriptionType === 'monthly' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
                  <p className="text-sm md:text-base text-blue-900">
                    <span className="font-semibold">月額プラン</span> - ¥200/月
                  </p>
                  <p className="text-xs md:text-sm text-blue-700 mt-1">次回更新日: 2025年1月7日</p>
                </div>

                {!showCancelConfirm ? (
                  <button
                    onClick={() => setShowCancelConfirm(true)}
                    className="w-full px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors text-sm md:text-base"
                  >
                    サブスクリプションを解約
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <button
                        onClick={handleCancelSubscription}
                        className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors text-sm md:text-base"
                      >
                        解約する
                      </button>
                      <button
                        onClick={() => setShowCancelConfirm(false)}
                        className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors text-sm md:text-base"
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {subscriptionType === 'lifetime' && (
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200">
                <p className="text-sm md:text-base text-yellow-900">
                  <span className="font-semibold">買い切りプラン</span> - ¥3,500（永久利用）
                </p>
                <p className="text-xs md:text-sm text-yellow-700 mt-1">
                  無期限でご利用いただけます
                </p>
              </div>
            )}
          </div>

          {/* Logout Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 border border-gray-200 shadow-lg">
            <h2 className="text-xl md:text-2xl text-gray-900 flex items-center gap-3 mb-4">
              <LogOut className="w-5 h-5 md:w-6 md:h-6 text-orange-600" />
              ログアウト
            </h2>
            <p className="text-sm md:text-base text-gray-600 mb-4">
              アカウントからログアウトします。再度ログインするには、メールアドレスとパスワードが必要です。
            </p>
            <button
              onClick={onLogout}
              className="w-full px-4 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <LogOut className="w-4 h-4 md:w-5 md:h-5" />
              ログアウト
            </button>
          </div>

          {/* Danger Zone - Less prominent */}
          <details className="group">
            <summary className="cursor-pointer list-none">
              <div className="bg-gray-50/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200 hover:bg-gray-100/80 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trash2 className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">アカウント削除</span>
                  </div>
                  <span className="text-gray-400 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </div>
              </div>
            </summary>

            <div className="mt-3 bg-red-50/60 backdrop-blur-sm rounded-xl p-4 md:p-5 border border-red-200">
              <p className="text-xs md:text-sm text-red-700 mb-3">
                アカウントを削除すると、すべてのデータが完全に削除され、復元できません。
              </p>

              {!showDeleteConfirm ? (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="w-full px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-xs md:text-sm border border-red-300"
                >
                  アカウントを削除
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs md:text-sm text-red-800 font-semibold">
                    本当に削除しますか？
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={handleDeleteAccount}
                      className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-xs md:text-sm"
                    >
                      削除する
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-xs md:text-sm"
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
