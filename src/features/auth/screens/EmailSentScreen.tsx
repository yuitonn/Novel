import { CheckCircle } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";

export function EmailSentScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const email = searchParams.get("email") || "";
  const purpose =
    (searchParams.get("purpose") as "signup" | "reset") || "signup";
  const isSignup = purpose === "signup";

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-6">
      <div className="w-full max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-green-100 p-4">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          {isSignup
            ? "確認メールを送信しました"
            : "リセットメールを送信しました"}
        </h1>

        <p className="mb-6 text-gray-600">
          <span className="font-medium text-gray-900">{email}</span>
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
              <span>
                {isSignup ? "確認リンクをクリック" : "リセットリンクをクリック"}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs text-white">
                3
              </span>
              <span>
                {isSignup ? "ログインして開始！" : "新しいパスワードを設定"}
              </span>
            </li>
          </ol>
        </div>

        <p className="mb-6 text-sm text-gray-500">
          メールが届かない場合は、迷惑メールフォルダもご確認ください
        </p>

        <button
          onClick={() => navigate("/auth/login")}
          className="w-full rounded-xl bg-black py-3 text-white transition-colors hover:bg-gray-800"
        >
          ログイン画面へ
        </button>
      </div>
    </div>
  );
}
