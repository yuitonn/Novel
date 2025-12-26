import { Lock, Save, X } from "lucide-react";

interface PasswordSectionProps {
  currentPassword: string;
  setCurrentPassword: (value: string) => void;
  newPassword: string;
  setNewPassword: (value: string) => void;
  confirmPassword: string;
  setConfirmPassword: (value: string) => void;
  showPasswordChange: boolean;
  setShowPasswordChange: (value: boolean) => void;
  handlePasswordChange: () => void;
  handleCancelPasswordChange: () => void;
}

export function PasswordSection({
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
}: PasswordSectionProps) {
  return (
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
              onClick={handleCancelPasswordChange}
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
  );
}
