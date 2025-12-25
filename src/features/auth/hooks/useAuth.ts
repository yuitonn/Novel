import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useEffect, useState } from "react";

/**
 * useAuth - 認証ロジックカスタムフック
 * Requirements: 3.3
 */
export const useAuth = () => {
  const { goToLanding, goToApp, getAuthMode } = useAppNavigation();

  // クエリパラメータからmodeを取得（デフォルトはlogin）
  const authMode = getAuthMode();
  const [isLogin, setIsLogin] = useState(authMode !== "signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // URLのmodeパラメータが変更された場合に同期
  useEffect(() => {
    setIsLogin(authMode !== "signup");
  }, [authMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToApp();
  };

  const handleBack = () => {
    goToLanding();
  };

  return {
    isLogin,
    setIsLogin,
    email,
    setEmail,
    password,
    setPassword,
    name,
    setName,
    handleSubmit,
    handleBack,
  };
};
