import { Save, User, X } from "lucide-react";

interface ProfileSectionProps {
  name: string;
  setName: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
  handleSave: () => void;
  handleCancelEdit: () => void;
}

export function ProfileSection({
  name,
  setName,
  email,
  setEmail,
  isEditing,
  setIsEditing,
  handleSave,
  handleCancelEdit,
}: ProfileSectionProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm md:rounded-3xl md:p-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="flex items-center gap-3 text-xl text-gray-900 md:text-2xl">
          <User className="h-5 w-5 text-purple-600 md:h-6 md:w-6" />
          プロフィール情報
        </h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-purple-600-2 rounded-xl text-sm text-white transition-colors hover:bg-purple-700 md:text-base"
          >
            編集
          </button>
        )}
      </div>

      <div className="space-y-4 md:space-y-5">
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
              onClick={handleCancelEdit}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-200 px-4 py-3 text-sm text-gray-700 transition-colors hover:bg-gray-300 md:text-base"
            >
              <X className="h-4 w-4 md:h-5 md:w-5" />
              キャンセル
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
