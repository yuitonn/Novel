import { supabase } from "./supabase";

export type UserProfile = {
  id: string;
  email: string;
  name: string;
};

// ============================================
// Profile API
// ============================================

export const profileApi = {
  async fetch(userId: string): Promise<UserProfile | null> {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Profile fetch error:", error);
      return null;
    }
    return data as UserProfile;
  },

  async create(userId: string, email: string, name: string): Promise<boolean> {
    const { error } = await supabase.from("users").insert({
      id: userId,
      email,
      name,
    });
    return !error;
  },

  async update(userId: string, updates: { name?: string }): Promise<void> {
    const { error } = await supabase
      .from("users")
      .update(updates)
      .eq("id", userId);

    if (error) throw error;
  },
};

// ============================================
// Auth API
// ============================================

export const authApi = {
  async signUp(email: string, password: string, name: string): Promise<void> {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (error) throw error;
  },

  async signIn(email: string, password: string): Promise<void> {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  },

  async signInWithGoogle(): Promise<void> {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/projects`,
      },
    });
    if (error) throw error;
  },

  async signOut(): Promise<void> {
    // Supabaseのローカルストレージを直接クリア
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("sb-")) {
        localStorage.removeItem(key);
      }
    });

    // タイムアウト付きでsignOutを実行（ハング防止）
    try {
      await Promise.race([
        supabase.auth.signOut(),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Timeout")), 3000)
        ),
      ]);
    } catch (error) {
      console.error("signOut error:", error);
    }
  },

  async resendConfirmationEmail(email: string): Promise<void> {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
    });
    if (error) throw error;
  },

  async resetPassword(email: string): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
    if (error) throw error;
  },

  async deleteAccount(accessToken: string): Promise<void> {
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/delete-user`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "アカウントの削除に失敗しました");
    }

    // ローカルストレージをクリア
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("sb-")) {
        localStorage.removeItem(key);
      }
    });
  },

  async getAccessToken(fallbackToken?: string): Promise<string> {
    const sessionResult = await Promise.race([
      supabase.auth.getSession(),
      new Promise<{ data: { session: null } }>((resolve) =>
        setTimeout(() => resolve({ data: { session: null } }), 5000)
      ),
    ]);

    const accessToken =
      sessionResult.data.session?.access_token || fallbackToken;
    if (!accessToken) {
      throw new Error("セッションが無効です");
    }
    return accessToken;
  },
};
