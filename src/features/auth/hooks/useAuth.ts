import { useAppNavigation } from "@/hooks/useAppNavigation";
import { useSupabaseAuth } from "@/lib/auth-context";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  loginSchema,
  signupSchema,
  type LoginFormData,
  type SignupFormData,
} from "../schemas/authSchema";

/**
 * Supabaseエラーメッセージを日本語に変換
 */
const translateError = (error: Error): string => {
  const message = error.message.toLowerCase();

  if (message.includes("invalid login credentials")) {
    return "メールアドレスまたはパスワードが正しくありません";
  }
  if (message.includes("email not confirmed")) {
    return "メールアドレスの確認が完了していません";
  }
  if (message.includes("user already registered")) {
    return "このメールアドレスは既に登録されています";
  }
  if (message.includes("password should be at least")) {
    return "パスワードは6文字以上で入力してください";
  }
  if (message.includes("invalid email")) {
    return "有効なメールアドレスを入力してください";
  }
  if (message.includes("network")) {
    return "ネットワークエラーが発生しました";
  }

  return error.message;
};

export const useAuth = () => {
  const { goToLanding, goToApp, getAuthMode } = useAppNavigation();
  const { signIn, signUp, signInWithGoogle, resetPassword, user, loading } =
    useSupabaseAuth();
  const authMode = getAuthMode();
  const [isLogin, setIsLogin] = useState(
    authMode !== "signup" && authMode !== "reset"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [showEmailSent, setShowEmailSent] = useState(false);
  const [sentEmail, setSentEmail] = useState("");
  const [showNewPasswordForm, setShowNewPasswordForm] = useState(
    authMode === "reset"
  );
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswordChanged, setShowPasswordChanged] = useState(false);

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const signupForm = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  useEffect(() => {
    setIsLogin(authMode !== "signup" && authMode !== "reset");
    // パスワードリセットモードの場合（メールのリンクから来た場合）
    if (authMode === "reset") {
      setShowNewPasswordForm(true);
    }
  }, [authMode]);

  // 認証済みの場合はアプリへリダイレクト（パスワードリセット中・変更完了画面表示中・メール確認画面表示中は除く）
  useEffect(() => {
    if (
      user &&
      !loading &&
      authMode !== "reset" &&
      !showPasswordChanged &&
      !showEmailSent
    ) {
      goToApp();
    }
  }, [user, loading, goToApp, authMode, showPasswordChanged, showEmailSent]);

  const handleLoginSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    try {
      await signIn(data.email, data.password);
      toast.success("ログインしました 🎉");
      // 少し待ってから遷移（auth stateの更新を待つ）
      setTimeout(() => {
        goToApp();
      }, 100);
    } catch (error) {
      const message =
        error instanceof Error
          ? translateError(error)
          : "メールアドレスまたはパスワードが正しくありません";
      toast.error(message);
      loginForm.setError("password", { message });
      setIsSubmitting(false);
    }
  };

  const handleSignupSubmit = async (data: SignupFormData) => {
    setIsSubmitting(true);
    try {
      await signUp(data.email, data.password, data.name);
      setSentEmail(data.email);
      setShowEmailSent(true);
      setIsSubmitting(false);
    } catch (error) {
      const message =
        error instanceof Error
          ? translateError(error)
          : "アカウントの作成に失敗しました";
      toast.error(message);
      signupForm.setError("email", { message });
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      const message =
        error instanceof Error
          ? translateError(error)
          : "Googleログインに失敗しました";
      toast.error(message);
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    setShowForgotPassword(true);
    setForgotPasswordEmail(loginForm.getValues("email") || "");
  };

  const handleResetPassword = async () => {
    if (!forgotPasswordEmail.trim()) {
      toast.error("メールアドレスを入力してください");
      return;
    }

    setIsSubmitting(true);
    try {
      console.log("Calling resetPassword...");
      await resetPassword(forgotPasswordEmail);
      console.log(
        "resetPassword completed, transitioning to email sent screen"
      );
      // 状態を先に設定してからモーダルを閉じる
      setSentEmail(forgotPasswordEmail);
      setShowEmailSent(true);
      setShowForgotPassword(false);
      setIsSubmitting(false);
      toast.success("パスワードリセットメールを送信しました");
    } catch (error) {
      console.error("resetPassword error:", error);
      const message =
        error instanceof Error
          ? translateError(error)
          : "メール送信に失敗しました";
      toast.error(message);
      setIsSubmitting(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (!newPassword.trim()) {
      toast.error("新しいパスワードを入力してください");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("パスワードは8文字以上で入力してください");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("パスワードが一致しません");
      return;
    }

    setIsSubmitting(true);
    try {
      // セッション確認
      const { supabase } = await import("@/lib/supabase");
      const { data: sessionData } = await supabase.auth.getSession();
      console.log("Current session:", sessionData.session);

      if (!sessionData.session) {
        toast.error(
          "セッションが無効です。もう一度パスワードリセットメールを送信してください。"
        );
        setIsSubmitting(false);
        return;
      }

      const { updatePassword } = await import("@/lib/supabase");
      console.log("Updating password...");
      await updatePassword(newPassword);
      console.log("Password updated successfully");
      toast.success("パスワードを変更しました");
      setShowNewPasswordForm(false);
      setNewPassword("");
      setConfirmPassword("");
      // パスワード変更完了画面を表示
      setSentEmail(sessionData.session.user.email || "");
      setShowPasswordChanged(true);
      setIsSubmitting(false);
    } catch (error) {
      console.error("Password update error:", error);
      const message =
        error instanceof Error
          ? translateError(error)
          : "パスワードの変更に失敗しました";
      toast.error(message);
      setIsSubmitting(false);
    }
  };

  const handleSubmit = isLogin
    ? loginForm.handleSubmit(handleLoginSubmit)
    : signupForm.handleSubmit(handleSignupSubmit);

  const handleBack = () => goToLanding();

  return {
    isLogin,
    setIsLogin,
    loginForm,
    signupForm,
    handleSubmit,
    handleGoogleLogin,
    handleForgotPassword,
    handleResetPassword,
    handleUpdatePassword,
    handleBack,
    isSubmitting,
    isLoading: loading,
    showForgotPassword,
    setShowForgotPassword,
    forgotPasswordEmail,
    setForgotPasswordEmail,
    showEmailSent,
    setShowEmailSent,
    sentEmail,
    showNewPasswordForm,
    setShowNewPasswordForm,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    showPasswordChanged,
    setShowPasswordChanged,
  };
};
