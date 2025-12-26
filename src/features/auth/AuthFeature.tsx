import { ArrowLeft } from "lucide-react";
import { useAuth } from "./hooks/useAuth";

const logoImage = "/images/logo.png";

export function AuthFeature() {
  const {
    isLogin,
    setIsLogin,
    loginForm,
    signupForm,
    handleSubmit,
    handleBack,
  } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-6">
      <div className="w-full max-w-md">
        <button
          onClick={handleBack}
          className="mb-12 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>戻る</span>
        </button>

        <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">
          <div className="mb-12 text-center">
            <img src={logoImage} alt="Novel" className="mx-auto mb-6 h-16" />
            <p className="texext-gray-700 mb-12">
              {isLogin ? "おかえりなさい" : "はじめまして！"}
            </p>
          </div>

          <div className="mb-8 flex gap-2 rounded-full bg-gray-100 p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 rounded-full py-3 transition-all duration-300 ${
                isLogin
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              ログイン
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 rounded-full py-3 transition-all duration-300 ${
                !isLogin
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              新規登録
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm text-gray-700"
                >
                  お名前
                </label>
                <input
                  id="name"
                  type="text"
                  {...signupForm.register("name")}
                  className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                  placeholder="山田太郎"
                />
                {signupForm.formState.errors.name && (
                  <p className="mt-1 text-sm text-red-500">
                    {signupForm.formState.errors.name.message}
                  </p>
                )}
              </div>
            )}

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
                {...(isLogin
                  ? loginForm.register("email")
                  : signupForm.register("email"))}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="example@email.com"
              />
              {(isLogin
                ? loginForm.formState.errors.email
                : signupForm.formState.errors.email) && (
                <p className="mt-1 text-sm text-red-500">
                  {isLogin
                    ? loginForm.formState.errors.email?.message
                    : signupForm.formState.errors.email?.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm text-gray-700"
              >
                パスワード
              </label>
              <input
                id="password"
                type="password"
                {...(isLogin
                  ? loginForm.register("password")
                  : signupForm.register("password"))}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="••••••••"
              />
              {(isLogin
                ? loginForm.formState.errors.password
                : signupForm.formState.errors.password) && (
                <p className="mt-1 text-sm text-red-500">
                  {isLogin
                    ? loginForm.formState.errors.password?.message
                    : signupForm.formState.errors.password?.message}
                </p>
              )}
            </div>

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
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          {isLogin ? (
            <>
              アカウントをお持ちでない方は{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-gray-900 hover:underline"
              >
                新規登録
              </button>
            </>
          ) : (
            <>
              すでにアカウントをお持ちの方は{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-gray-900 hover:underline"
              >
                ログイン
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
