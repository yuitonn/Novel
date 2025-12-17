import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";

// 画像パスを定数として定義（ローカル開発用）
const logoImage = "/images/logo.png";

interface AuthPageProps {
  onBack: () => void;
  onLogin: () => void;
  onSignup?: () => void;
  defaultMode?: "login" | "signup";
}

export function AuthPage({
  onBack,
  onLogin,
  onSignup,
  defaultMode = "login",
}: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(defaultMode === "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ここでは認証処理をスキップ
    if (isLogin) {
      // Existing user login
      onLogin();
    } else {
      // New user signup - go to pricing
      if (onSignup) {
        onSignup();
      } else {
        onLogin();
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-6">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-12 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>戻る</span>
        </button>

        {/* Auth Card */}
        <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">
          {/* Logo */}
          <div className="mb-12 text-center">
            <img src={logoImage} alt="Novel" className="mx-auto mb-6 h-16" />
            <p className="text-xl text-gray-700">
              {isLogin ? "おかえりなさい" : "はじめまして！"}
            </p>
          </div>

          {/* Toggle */}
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

          {/* Form */}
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                  placeholder="山田太郎"
                  required={!isLogin}
                />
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="example@email.com"
                required
              />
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="••••••••"
                required
              />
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

        {/* Footer */}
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
