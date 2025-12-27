import { supabase } from "@/api/supabase";
import { userApi, type UserProfile } from "@/api/supabaseApi";
import type { Session, User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  loading: boolean;
  setProfile: (profile: UserProfile | null) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

/**
 * AuthProvider - 認証状態を管理するコンテキスト
 * 状態管理のみを担当。認証操作はauthApiを直接使用。
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let hasInitialized = false;

    // IMPORTANT: onAuthStateChange内でSupabase操作を行うとデッドロックが発生する (auth-js#762)
    // そのため、プロフィール取得はsetTimeoutで遅延実行する
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;

      if (!hasInitialized) {
        hasInitialized = true;
        setLoading(false);
      }

      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        const userId = session.user.id;
        const metadata = session.user.user_metadata;
        const email = session.user.email || "";

        // setTimeout(fn, 0)でコールバック外に処理を移動
        setTimeout(async () => {
          if (!isMounted) return;

          const existingProfile = await userApi.fetch(userId);
          if (!isMounted) return;

          if (existingProfile) {
            setProfile(existingProfile);
          } else {
            // 初回ログイン時にプロフィールを作成
            const name = metadata?.name || metadata?.full_name || "ユーザー";
            const success = await userApi.create(userId, email, name);
            if (success && isMounted) {
              const newProfile = await userApi.fetch(userId);
              setProfile(newProfile);
            }
          }
        }, 0);
      } else {
        setProfile(null);
      }
    });

    // フォールバック: 5秒後にまだloadingならfalseに
    const timeout = setTimeout(() => {
      if (isMounted && !hasInitialized) {
        setLoading(false);
      }
    }, 5000);

    return () => {
      isMounted = false;
      clearTimeout(timeout);
      subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, session, profile, loading, setProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * useAuthContext - 認証状態のみを取得（内部用）
 */
function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }
  return context;
}

// 後方互換性のためのエイリアス
const useSupabaseAuth = useAuthContext;

// eslint-disable-next-line react-refresh/only-export-components
export { useAuthContext, useSupabaseAuth };
