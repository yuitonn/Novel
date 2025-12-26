import { ArrowLeft } from "lucide-react";
import { AuthFooter, AuthForm, AuthHeader, AuthTabs } from "./components";
import { useAuth } from "./hooks/useAuth";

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
          />
        </div>

        <AuthFooter
          isLogin={isLogin}
          onLoginClick={() => setIsLogin(true)}
          onSignupClick={() => setIsLogin(false)}
        />
      </div>
    </div>
  );
}
