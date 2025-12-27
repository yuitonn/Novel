import { AlertCircle } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";

export function LinkErrorScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const error = searchParams.get("error") || "エラーが発生しました";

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

        <p className="mb-6 text-gray-600">{error}</p>

        <button
          onClick={() => navigate("/auth/forgot-password")}
          className="w-full rounded-xl bg-black py-3 text-white transition-colors hover:bg-gray-800"
        >
          もう一度メールを送信
        </button>
      </div>
    </div>
  );
}
