import { useSupabaseAuth } from "@/contexts/AuthContext";
import { authApi } from "@/features/auth/api/authApi";
import { useState } from "react";
import { toast } from "sonner";

/**
 * useLogout - ログアウトロジック
 */
export function useLogout() {
  const { setProfile } = useSupabaseAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      setProfile(null);
      await authApi.signOut();
      toast.success("ログアウトしました");
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/";
    }
  };

  return {
    isLoggingOut,
    handleLogout,
  };
}
