import type { Session, User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "./supabase";

type UserProfile = {
  id: string;
  email: string;
  name: string;
};

type AuthContextType = {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: { name?: string }) => Promise<void>;
  refreshProfile: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  resendConfirmationEmail: (email: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // プロフィール取得
  const fetchProfile = async (userId: string) => {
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
  };

  const refreshProfile = async () => {
    if (user) {
      const profileData = await fetchProfile(user.id);
      setProfile(profileData);
    }
  };

  useEffect(() => {
    let isMounted = true;

    // タイムアウト: 5秒後にloadingをfalseに（フォールバック）
    const timeout = setTimeout(() => {
      if (isMounted && loading) {
        setLoading(false);
      }
    }, 5000);

    // Get initial session
    supabase.auth
      .getSession()
      .then(async ({ data: { session } }) => {
        if (!isMounted) return;
        clearTimeout(timeout);
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);

        if (session?.user) {
          fetchProfile(session.user.id).then(setProfile);
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error("[Auth] getSession error:", err);
        clearTimeout(timeout);
        setLoading(false);
      });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session);
      setUser(session?.user ?? null);

      // プロフィールも更新（非同期）
      if (session?.user) {
        // プロフィールを取得、なければ作成
        const existingProfile = await fetchProfile(session.user.id);
        if (existingProfile) {
          setProfile(existingProfile);
        } else {
          // 初回ログイン時（メール確認後）にプロフィールを作成
          const metadata = session.user.user_metadata;
          const { error: insertError } = await supabase.from("users").insert({
            id: session.user.id,
            email: session.user.email || "",
            name: metadata?.name || metadata?.full_name || "ユーザー",
          });
          if (!insertError) {
            const newProfile = await fetchProfile(session.user.id);
            setProfile(newProfile);
          }
        }

        // パスワードリセットの場合はリダイレクトしない（useAuthで処理）
        // 通常のログイン/メール確認の場合のみリダイレクト
        if (
          event === "SIGNED_IN" &&
          !window.location.hash.includes("type=recovery")
        ) {
          if (window.location.pathname === "/auth") {
            // 認証ページからのログインの場合のみリダイレクト
            // ハッシュにaccess_tokenがある場合はSupabaseに処理を任せる
          }
        }
      } else {
        setProfile(null);
      }
    });

    return () => {
      isMounted = false;
      clearTimeout(timeout);
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (error) throw error;

    // プロフィールはメール確認後に作成される（onAuthStateChangeで処理）
    // メール未確認の状態ではRLSでINSERTできないため
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/projects`,
      },
    });
    if (error) throw error;
  };

  const signOut = async () => {
    // ローカルのセッション情報を先にクリア
    setUser(null);
    setSession(null);
    setProfile(null);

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
  };

  const updateProfile = async (updates: { name?: string }) => {
    if (!user) throw new Error("ログインが必要です");

    const { error } = await supabase
      .from("users")
      .update(updates)
      .eq("id", user.id);

    if (error) throw error;

    // ローカルのプロフィールも更新
    if (profile) {
      setProfile({ ...profile, ...updates });
    }
  };

  const deleteAccount = async () => {
    if (!user) throw new Error("ログインが必要です");

    // Edge Functionを呼び出してauth.usersから削除
    // getSessionにタイムアウトを設定（ハング防止）
    const sessionResult = await Promise.race([
      supabase.auth.getSession(),
      new Promise<{ data: { session: null } }>((resolve) =>
        setTimeout(() => resolve({ data: { session: null } }), 5000)
      ),
    ]);

    const accessToken =
      sessionResult.data.session?.access_token || session?.access_token;
    if (!accessToken) {
      throw new Error("セッションが無効です");
    }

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

    // ローカルのセッション情報をクリア
    setUser(null);
    setSession(null);
    setProfile(null);

    // Supabaseのローカルストレージをクリア
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("sb-")) {
        localStorage.removeItem(key);
      }
    });
  };

  const resendConfirmationEmail = async (email: string) => {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
    });
    if (error) throw error;
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
    if (error) throw error;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
        updateProfile,
        refreshProfile,
        deleteAccount,
        resendConfirmationEmail,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useSupabaseAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useSupabaseAuth must be used within AuthProvider");
  }
  return context;
};
