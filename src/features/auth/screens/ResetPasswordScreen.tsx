import { supabase, updatePassword } from "@/lib/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import {
  resetPasswordSchema,
  type ResetPasswordFormData,
} from "../schemas/authSchema";
import { translateAuthError } from "../utils/translateError";

export function ResetPasswordScreen() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSession, setHasSession] = useState<boolean | null>(null);

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  // URLのハッシュからエラーを検出
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("error=")) {
      const params = new URLSearchParams(hash.substring(1));
      const errorCode = params.get("error_code");
      const errorDesc = params.get("error_description");

      if (errorCode === "otp_expired") {
        navigate(
          `/auth/link-error?error=${encodeURIComponent("リンクの有効期限が切れています。もう一度パスワードリセットメールを送信してください。")}`
        );
      } else if (errorDesc) {
        navigate(
          `/auth/link-error?error=${encodeURIComponent(decodeURIComponent(errorDesc.replace(/\+/g, " ")))}`
        );
      }
      return;
    }

    // セッション確認
    supabase.auth.getSession().then(({ data }) => {
      setHasSession(!!data.session);
      if (!data.session) {
        toast.error(
          "セッションが無効です。もう一度パスワードリセットメールを送信してください。"
        );
      }
    });
  }, [navigate]);

  const handleSubmit = async (data: ResetPasswordFormData) => {
    setIsSubmitting(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();

      if (!sessionData.session) {
        toast.error(
          "セッションが無効です。もう一度パスワードリセットメールを送信してください。"
        );
        setIsSubmitting(false);
        return;
      }

      await updatePassword(data.password);
      toast.success("パスワードを変更しました");
      navigate(
        `/auth/password-changed?email=${encodeURIComponent(sessionData.session.user.email || "")}`
      );
    } catch (error) {
      toast.error(translateAuthError(error));
      setIsSubmitting(false);
    }
  };

  if (hasSession === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-900 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-6">
      <div className="w-full max-w-md">
        <button
          onClick={() => navigate("/auth/login")}
          className="mb-12 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>ログインに戻る</span>
        </button>

        <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">
          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            新しいパスワードを設定
          </h1>
          <p className="mb-8 text-gray-600">
            新しいパスワードを入力してください。
          </p>

          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm text-gray-700"
              >
                新しいパスワード
              </label>
              <input
                id="password"
                type="password"
                {...form.register("password")}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="••••••••"
              />
              {form.formState.errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {form.formState.errors.password.message}
                </p>
              )}
              <p className="mt-1 text-xs text-gray-500">8文字以上</p>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm text-gray-700"
              >
                パスワード確認
              </label>
              <input
                id="confirmPassword"
                type="password"
                {...form.register("confirmPassword")}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="••••••••"
              />
              {form.formState.errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {form.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !hasSession}
              className="w-full rounded-xl bg-black py-4 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {isSubmitting ? "変更中..." : "パスワードを変更"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
