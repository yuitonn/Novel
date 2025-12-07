import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import logoImage from 'figma:asset/d1bb135d31a04619eb3f30b6a19e3f820fab052a.png';

interface AuthPageProps {
  onBack: () => void;
  onLogin: () => void;
  onSignup?: () => void;
  defaultMode?: 'login' | 'signup';
}

export function AuthPage({ onBack, onLogin, onSignup, defaultMode = 'login' }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(defaultMode === 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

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
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>戻る</span>
        </button>

        {/* Auth Card */}
        <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-10">
          {/* Logo */}
          <div className="text-center mb-12">
            <img src={logoImage} alt="Novel" className="h-16 mx-auto mb-6" />
            <p className="text-xl text-gray-700">
              {isLogin ? 'おかえりなさい' : 'はじめまして！'}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex gap-2 mb-8 bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-full transition-all duration-300 ${
                isLogin
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              ログイン
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-full transition-all duration-300 ${
                !isLogin
                  ? 'bg-white shadow-sm text-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              新規登録
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm text-gray-700 mb-2">
                  お名前
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                  placeholder="山田太郎"
                  required={!isLogin}
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                メールアドレス
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                placeholder="example@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
                パスワード
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            {isLogin && (
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  パスワードを忘れた方
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-black text-white rounded-xl hover:bg-gray-800 transition-all duration-300 hover:scale-105 mt-6"
            >
              {isLogin ? 'ログイン' : '登録する'}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          {isLogin ? (
            <>
              アカウントをお持ちでない方は{' '}
              <button
                onClick={() => setIsLogin(false)}
                className="text-gray-900 hover:underline"
              >
                新規登録
              </button>
            </>
          ) : (
            <>
              すでにアカウントをお持ちの方は{' '}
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