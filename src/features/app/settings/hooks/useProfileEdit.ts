import { userApi } from "@/api/supabaseApi";
import { useSupabaseAuth } from "@/contexts/AuthContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const profileSchema = z.object({
  name: z.string().min(1, "名前を入力してください"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

/**
 * useProfileEdit - プロフィール編集ロジック
 */
export function useProfileEdit() {
  const { user, profile, setProfile } = useSupabaseAuth();

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    values: { name: profile?.name || user?.user_metadata?.name || "" },
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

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

  const handleCancel = () => {
    setIsEditing(false);
    form.reset();
  };

  const startEditing = () => setIsEditing(true);

  return {
    form,
    email: profile?.email || user?.email || "",
    isEditing,
    isSaving,
    handleSave,
    handleCancel,
    startEditing,
  };
}
