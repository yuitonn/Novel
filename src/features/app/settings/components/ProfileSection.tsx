import { Save, User, X } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";

interface ProfileSectionProps {
  form: UseFormReturn<{ name: string }>;
  email: string;
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
  isSaving: boolean;
  onSave: (data: { name: string }) => void;
  onCancel: () => void;
}

export function ProfileSection({
  form,
  email,
  isEditing,
  setIsEditing,
  isSaving,
  onSave,
  onCancel,
}: ProfileSectionProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg md:rounded-3xl md:p-8 dark:border-[#3d3358] dark:bg-[#252035]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-foreground flex items-center gap-3 text-xl md:text-2xl">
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

      <form
        onSubmit={form.handleSubmit(onSave)}
        className="space-y-4 md:space-y-5"
      >
        <div>
          <label className="text-muted-foreground mb-2 block text-sm md:text-base">
            名前
          </label>
          <input
            type="text"
            {...form.register("name")}
            disabled={!isEditing}
            className="border-border bg-input-background text-foreground disabled:bg-muted disabled:text-muted-foreground w-full rounded-xl border px-4 py-3 text-sm focus:border-transparent focus:ring-2 focus:ring-purple-500 md:text-base"
          />
          {form.formState.errors.name && (
            <p className="mt-1 text-sm text-red-500">
              {form.formState.errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-muted-foreground mb-2 block text-sm md:text-base">
            メールアドレス
          </label>
          <input
            type="email"
            value={email}
            disabled
            className="border-border bg-input-background text-foreground disabled:bg-muted disabled:text-muted-foreground w-full rounded-xl border px-4 py-3 text-sm md:text-base"
          />
        </div>

        {isEditing && (
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm text-white transition-colors hover:bg-purple-700 disabled:opacity-50 md:text-base"
            >
              <Save className="h-4 w-4 md:h-5 md:w-5" />
              {isSaving ? "保存中..." : "保存"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="bg-muted text-muted-foreground hover:bg-accent flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm transition-colors md:text-base"
            >
              <X className="h-4 w-4 md:h-5 md:w-5" />
              キャンセル
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
