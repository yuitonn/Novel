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
  onSubmit: (e: React.FormEvent) => void;
}

export function AuthForm({
  isLogin,
  loginForm,
  signupForm,
  onSubmit,
}: AuthFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {!isLogin && (
        <FormField
          id="name"
          label="お名前"
          type="text"
          placeholder="山田太郎"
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
            className="text-sm text-gray-600 transition-colors hover:text-gray-900"
          >
            パスワードを忘れた方
          </button>
        </div>
      )}

      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-black py-4 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800"
      >
        {isLogin ? "ログイン" : "登録する"}
      </button>
    </form>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  register: ReturnType<UseFormReturn<any>["register"]>;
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
        className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
