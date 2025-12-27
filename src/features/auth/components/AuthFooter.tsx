import { Link } from "react-router";

interface AuthFooterProps {
  isLogin: boolean;
}

export function AuthFooter({ isLogin }: AuthFooterProps) {
  return (
    <p className="mt-6 text-center text-sm text-gray-500">
      {isLogin ? (
        <>
          アカウントをお持ちでない方は{" "}
          <Link to="/auth/signup" className="text-gray-900 hover:underline">
            新規登録
          </Link>
        </>
      ) : (
        <>
          すでにアカウントをお持ちの方は{" "}
          <Link to="/auth/login" className="text-gray-900 hover:underline">
            ログイン
          </Link>
        </>
      )}
    </p>
  );
}
