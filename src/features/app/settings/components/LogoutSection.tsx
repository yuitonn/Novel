import { LogOut } from "lucide-react";

interface LogoutSectionProps {
  handleLogout: () => void;
}

export function LogoutSection({ handleLogout }: LogoutSectionProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm md:rounded-3xl md:p-8">
      <h2 className="mb-4 flex items-center gap-3 text-xl text-gray-900 md:text-2xl">
        <LogOut className="h-5 w-5 text-orange-600 md:h-6 md:w-6" />
        ログアウト
      </h2>
      <p className="mb-4 text-sm text-gray-600 md:text-base">
        アカウントからログアウトします。再度ログインするには、メールアドレスとパスワードが必要です。
      </p>
      <button
        onClick={handleLogout}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm text-white transition-colors hover:bg-orange-600 md:text-base"
      >
        <LogOut className="h-4 w-4 md:h-5 md:w-5" />
        ログアウト
      </button>
    </div>
  );
}
