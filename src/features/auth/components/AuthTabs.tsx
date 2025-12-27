import { Link } from "react-router";

interface AuthTabsProps {
  isLogin: boolean;
}

export function AuthTabs({ isLogin }: AuthTabsProps) {
  return (
    <div className="mb-8 flex gap-2 rounded-full bg-gray-100 p-1">
      <Link
        to="/auth/login"
        className={`flex-1 rounded-full py-3 text-center transition-all duration-300 ${
          isLogin
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        ログイン
      </Link>
      <Link
        to="/auth/signup"
        className={`flex-1 rounded-full py-3 text-center transition-all duration-300 ${
          !isLogin
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        新規登録
      </Link>
    </div>
  );
}
