import { useSupabaseAuth } from "@/lib/auth-context";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from "../schemas/authSchema";
import { translateAuthError } from "../utils/translateError";

export function ForgotPasswordScreen() {
  const navigate = useNavigate();
  const { resetPassword } = useSupabaseAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const handleSubmit = async (data: ForgotPasswordFormData) => {
    setIsSubmitting(true);
    try {
      await resetPassword(data.email);
      toast.success("パスワードリセットメールを送信しました");
      navigate(
        `/auth/email-sent?email=${encodeURIComponent(data.email)}&purpose=reset`
      );
    } catch (error) {
      toast.error(translateAuthError(error));
      setIsSubmitting(false);
    }
  };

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
            パスワードをリセット
          </h1>
          <p className="mb-8 text-gray-600">
            登録したメールアドレスを入力してください。パスワードリセット用のリンクを送信します。
          </p>

          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm text-gray-700"
              >
                メールアドレス
              </label>
              <input
                id="email"
                type="email"
                {...form.register("email")}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="example@email.com"
              />
              {form.formState.errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-black py-4 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {isSubmitting ? "送信中..." : "リセットメールを送信"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
