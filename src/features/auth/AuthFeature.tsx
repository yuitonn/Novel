import { useAppNavigation } from "@/hooks/useAppNavigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle,
  Eye,
  EyeOff,
  Lock,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AuthFooter, AuthForm, AuthHeader, AuthTabs } from "./components";
import { useAuth } from "./hooks/useAuth";

export function AuthFeature() {
  const { goToApp } = useAppNavigation();
  const {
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
  } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [linkError, setLinkError] = useState<string | null>(null);

  // URLのハッシュからエラーを検出
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("error=")) {
      const params = new URLSearchParams(hash.substring(1));
      const errorCode = params.get("error_code");
      const errorDesc = params.get("error_description");

      if (errorCode === "otp_expired") {
        setLinkError(
          "リンクの有効期限が切れています。もう一度パスワードリセットメールを送信してください。"
        );
      } else if (errorDesc) {
        setLinkError(decodeURIComponent(errorDesc.replace(/\+/g, " ")));
      }
    }
  }, []);

  // リンクエラー画面
  if (linkError && showNewPasswordForm) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white p-6">
        <div className="w-full max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-red-100 p-4">
              <AlertCircle className="h-12 w-12 text-red-600" />
            </div>
          </div>

          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            リンクが無効です
          </h1>

          <p className="mb-6 text-gray-600">{linkError}</p>

          <button
            onClick={() => {
              setLinkError(null);
              setShowNewPasswordForm(false);
              setShowForgotPassword(true);
              window.history.replaceState(null, "", "/auth");
            }}
            className="w-full rounded-xl bg-black py-3 text-white transition-colors hover:bg-gray-800"
          >
            もう一度メールを送信
          </button>
        </div>
      </div>
    );
  }

  // パスワード変更完了画面
  if (showPasswordChanged) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white p-6">
        <div className="w-full max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-green-100 p-4">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>

          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            パスワードを変更しました
          </h1>

          <p className="mb-6 text-gray-600">
            <span className="font-medium text-gray-900">{sentEmail}</span>
            <br />
            のパスワードが正常に変更されました
          </p>

          <div className="mb-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 text-left">
            <h3 className="mb-3 font-medium text-gray-900">変更完了:</h3>
            <p className="text-sm text-gray-600">
              新しいパスワードでログインできるようになりました。
              アプリに移動して引き続きご利用ください。
            </p>
          </div>

          <button
            onClick={() => goToApp()}
            className="w-full rounded-xl bg-black py-3 text-white transition-colors hover:bg-gray-800"
          >
            アプリへ移動
          </button>
        </div>
      </div>
    );
  }

  // 新しいパスワード設定画面
  if (showNewPasswordForm) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white p-6">
        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-orange-100 p-4">
                <Lock className="h-8 w-8 text-orange-600" />
              </div>
            </div>

            <h1 className="mb-2 text-center text-2xl font-bold text-gray-900">
              新しいパスワードを設定
            </h1>
            <p className="mb-6 text-center text-sm text-gray-600">
              8文字以上のパスワードを入力してください
            </p>

            {/* 新しいパスワード */}
            <div className="mb-4">
              <label className="mb-2 block text-sm text-gray-700">
                新しいパスワード
              </label>
              <div className="flex items-center gap-2">
                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="flex-1 rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                  placeholder="8文字以上"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 rounded-lg p-3 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* パスワード確認 */}
            <div className="mb-6">
              <label className="mb-2 block text-sm text-gray-700">
                パスワード確認
              </label>
              <div className="flex items-center gap-2">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="flex-1 rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                  placeholder="もう一度入力"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="shrink-0 rounded-lg p-3 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              onClick={handleUpdatePassword}
              disabled={isSubmitting}
              className="w-full rounded-xl bg-black py-3 text-white transition-colors hover:bg-gray-800 disabled:opacity-50"
            >
              {isSubmitting ? "変更中..." : "パスワードを変更"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // メール確認画面
  if (showEmailSent) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white p-6">
        <div className="w-full max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-green-100 p-4">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>

          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            確認メールを送信しました
          </h1>

          <p className="mb-6 text-gray-600">
            <span className="font-medium text-gray-900">{sentEmail}</span>
            <br />
            にメールを送信しました
          </p>

          <div className="mb-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 text-left">
            <h3 className="mb-3 font-medium text-gray-900">次のステップ:</h3>
            <ol className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs text-white">
                  1
                </span>
                <span>メールアプリを開く</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs text-white">
                  2
                </span>
                <span>確認リンクをクリック</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs text-white">
                  3
                </span>
                <span>ログインして開始！</span>
              </li>
            </ol>
          </div>

          <p className="mb-6 text-sm text-gray-500">
            メールが届かない場合は、迷惑メールフォルダもご確認ください
          </p>

          <button
            onClick={() => {
              setShowEmailSent(false);
              setIsLogin(true);
            }}
            className="w-full rounded-xl bg-black py-3 text-white transition-colors hover:bg-gray-800"
          >
            ログイン画面へ
          </button>
        </div>
      </div>
    );
  }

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
          <AuthHeader isLogin={isLogin} />

          <AuthTabs
            isLogin={isLogin}
            onLoginClick={() => setIsLogin(true)}
            onSignupClick={() => setIsLogin(false)}
          />

          <AuthForm
            isLogin={isLogin}
            loginForm={loginForm}
            signupForm={signupForm}
            onSubmit={handleSubmit}
            onGoogleLogin={handleGoogleLogin}
            onForgotPassword={handleForgotPassword}
            isSubmitting={isSubmitting}
          />
        </div>

        <AuthFooter
          isLogin={isLogin}
          onLoginClick={() => setIsLogin(true)}
          onSignupClick={() => setIsLogin(false)}
        />
      </div>

      {/* パスワードリセットモーダル */}
      {showForgotPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">
                パスワードをリセット
              </h3>
              <button
                onClick={() => setShowForgotPassword(false)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mb-4 text-sm text-gray-600">
              登録したメールアドレスを入力してください。パスワードリセット用のリンクを送信します。
            </p>
            <div className="mb-4">
              <label className="mb-2 block text-sm text-gray-700">
                メールアドレス
              </label>
              <input
                type="email"
                value={forgotPasswordEmail}
                onChange={(e) => setForgotPasswordEmail(e.target.value)}
                autoComplete="off"
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-gray-900"
                placeholder="example@email.com"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowForgotPassword(false)}
                className="flex-1 rounded-xl border border-gray-300 py-3 text-gray-700 transition-colors hover:bg-gray-50"
              >
                キャンセル
              </button>
              <button
                onClick={handleResetPassword}
                disabled={isSubmitting}
                className="flex-1 rounded-xl bg-black py-3 text-white transition-colors hover:bg-gray-800 disabled:opacity-50"
              >
                {isSubmitting ? "送信中..." : "送信"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
