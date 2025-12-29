import { useSupabaseAuth } from "@/contexts/AuthContext";
import { authApi } from "@/features/auth/api/authApi";
import { useAppNavigation } from "@/hooks/useAppNavigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { AuthFooter, AuthHeader, AuthTabs } from "../components";
import { signupSchema, type SignupFormData } from "../schemas/authSchema";
import { translateAuthError } from "../utils/translateError";

export function SignupScreen() {
  const navigate = useNavigate();
  const { goToLanding, goToApp } = useAppNavigation();
  const { user, loading } = useSupabaseAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  // 認証済みならアプリへ
  useEffect(() => {
    if (user && !loading) {
      goToApp();
    }
  }, [user, loading, goToApp]);

  const handleSignup = async (data: SignupFormData) => {
    setIsSubmitting(true);
    try {
      await authApi.signUp(data.email, data.password, data.name);
      navigate(
        `/auth/email-sent?email=${encodeURIComponent(data.email)}&purpose=signup`
      );
    } catch (error) {
      toast.error(translateAuthError(error));
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    try {
      await authApi.signInWithGoogle();
    } catch (error) {
      toast.error(translateAuthError(error));
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-6">
      <div className="w-full max-w-md">
        <button
          onClick={goToLanding}
          className="mb-12 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>戻る</span>
        </button>

        <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">
          <AuthHeader isLogin={false} />
          <AuthTabs isLogin={false} />

          <div className="space-y-5">
            <GoogleButton
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
              label="Googleで登録"
            />
            <Divider />

            <form
              onSubmit={form.handleSubmit(handleSignup)}
              className="space-y-5"
            >
              <FormField
                id="name"
                label="お名前"
                type="text"
                placeholder="山田太郎"
                register={form.register("name")}
                error={form.formState.errors.name?.message}
              />
              <FormField
                id="email"
                label="メールアドレス"
                type="email"
                placeholder="example@email.com"
                register={form.register("email")}
                error={form.formState.errors.email?.message}
              />
              <FormField
                id="password"
                label="パスワード"
                type="password"
                placeholder="••••••••"
                register={form.register("password")}
                error={form.formState.errors.password?.message}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full rounded-xl bg-black py-4 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSubmitting ? "処理中..." : "登録する"}
              </button>
            </form>
          </div>
        </div>

        <AuthFooter isLogin={false} />
      </div>
    </div>
  );
}

// Shared components
function GoogleButton({
  onClick,
  disabled,
  label,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white py-3 text-gray-700 transition-all duration-300 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
      {label}
    </button>
  );
}

function Divider() {
  return (
    <div className="relative">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-300" />
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="bg-white px-4 text-gray-500">または</span>
      </div>
    </div>
  );
}

function FormField({
  id,
  label,
  type,
  placeholder,
  register,
  error,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  register: ReturnType<typeof useForm>["register"] extends (
    name: string
  ) => infer R
    ? R
    : never;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-gray-700">
        {label}
      </label>
      <input
        id={id}
        type={type}
        {...register}
        className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-gray-900 focus:outline-none"
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
