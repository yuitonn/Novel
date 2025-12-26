interface AuthTabsProps {
  isLogin: boolean;
  onLoginClick: () => void;
  onSignupClick: () => void;
}

export function AuthTabs({
  isLogin,
  onLoginClick,
  onSignupClick,
}: AuthTabsProps) {
  return (
    <div className="mb-8 flex gap-2 rounded-full bg-gray-100 p-1">
      <button
        onClick={onLoginClick}
        className={`flex-1 rounded-full py-3 transition-all duration-300 ${
          isLogin
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        ログイン
      </button>
      <button
        onClick={onSignupClick}
        className={`flex-1 rounded-full py-3 transition-all duration-300 ${
          !isLogin
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        新規登録
      </button>
    </div>
  );
}
