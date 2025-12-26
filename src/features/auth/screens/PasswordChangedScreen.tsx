import { useAppNavigation } from "@/hooks/useAppNavigation";
import { CheckCircle } from "lucide-react";
import { useSearchParams } from "react-router";

export function PasswordChangedScreen() {
  const { goToApp } = useAppNavigation();
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";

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

        <p className="mb-8 text-gray-600">
          {email && (
            <>
              <span className="font-medium text-gray-900">{email}</span>
              <br />
            </>
          )}
          新しいパスワードでログインできます
        </p>

        <button
          onClick={goToApp}
          className="w-full rounded-xl bg-black py-3 text-white transition-colors hover:bg-gray-800"
        >
          アプリを開く
        </button>
      </div>
    </div>
  );
}
