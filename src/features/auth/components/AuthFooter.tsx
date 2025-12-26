interface AuthFooterProps {
  isLogin: boolean;
  onLoginClick: () => void;
  onSignupClick: () => void;
}

export function AuthFooter({
  isLogin,
  onLoginClick,
  onSignupClick,
}: AuthFooterProps) {
  return (
    <p className="mt-6 text-center text-sm text-gray-500">
      {isLogin ? (
        <>
          アカウントをお持ちでない方は{" "}
          <button
            onClick={onSignupClick}
            className="text-gray-900 hover:underline"
          >
            新規登録
          </button>
        </>
      ) : (
        <>
          すでにアカウントをお持ちの方は{" "}
          <button
            onClick={onLoginClick}
            className="text-gray-900 hover:underline"
          >
            ログイン
          </button>
        </>
      )}
    </p>
  );
}
