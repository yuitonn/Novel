import type { UseFormReturn } from "react-hook-form";

interface LoginFormData {
  email: string;
  password: string;
}

interface SignupFormData {
  name: string;
  email: string;
  password: string;
}

interface AuthFormProps {
  isLogin: boolean;
  loginForm: UseFormReturn<LoginFormData>;
  signupForm: UseFormReturn<SignupFormData>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onGoogleLogin: () => Promise<void>;
  onForgotPassword: () => void;
  isSubmitting?: boolean;
}

export function AuthForm({
  isLogin,
  loginForm,
  signupForm,
  onSubmit,
  onGoogleLogin,
  onForgotPassword,
  isSubmitting = false,
}: AuthFormProps) {
  return (
    <div className="space-y-5">
      {/* Googleログインボタン */}
      <button
        type="button"
        onClick={onGoogleLogin}
        disabled={isSubmitting}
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
        Googleで{isLogin ? "ログイン" : "登録"}
      </button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-gray-500">または</span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        {!isLogin && (
          <FormField
            id="name"
            label="お名前"
            type="text"
            placeholder="User name"
            register={signupForm.register("name")}
            error={signupForm.formState.errors.name?.message}
          />
        )}

        <FormField
          id="email"
          label="メールアドレス"
          type="email"
          placeholder="example@email.com"
          register={
            isLogin ? loginForm.register("email") : signupForm.register("email")
          }
          error={
            isLogin
              ? loginForm.formState.errors.email?.message
              : signupForm.formState.errors.email?.message
          }
        />

        <FormField
          id="password"
          label="パスワード"
          type="password"
          placeholder="••••••••"
          register={
            isLogin
              ? loginForm.register("password")
              : signupForm.register("password")
          }
          error={
            isLogin
              ? loginForm.formState.errors.password?.message
              : signupForm.formState.errors.password?.message
          }
        />

        {isLogin && (
          <div className="text-right">
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-sm text-gray-600 transition-colors hover:text-gray-900"
            >
              パスワードを忘れた方
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 w-full rounded-xl bg-black py-4 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
        >
          {isSubmitting ? "処理中..." : isLogin ? "ログイン" : "登録する"}
        </button>
      </form>
    </div>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  register: ReturnType<
    UseFormReturn<LoginFormData | SignupFormData>["register"]
  >;
  error?: string;
}

function FormField({
  id,
  label,
  type,
  placeholder,
  register,
  error,
}: FormFieldProps) {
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
