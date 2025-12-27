import { useAppNavigation } from "@/hooks/useAppNavigation";
import { ArrowLeft } from "lucide-react";

const logoImage = "/images/logo.png";

export function PrivacyPolicy() {
  const { goBack } = useAppNavigation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 pt-6 md:px-8 md:pt-8">
        <div className="mb-8 flex items-center justify-between md:mb-12">
          <button
            onClick={() => goBack()}
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-gray-600 transition-colors hover:bg-white/50 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>戻る</span>
          </button>
          <img
            src={logoImage}
            alt="Novel Logo"
            className="h-10 w-auto object-contain md:h-14"
          />
          <div className="w-20 md:w-32"></div>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-4 py-8 md:px-8 md:py-12">
        <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur-sm md:rounded-3xl md:p-10">
          <h1 className="mb-4 text-2xl text-gray-900 md:mb-6 md:text-3xl">
            プライバシーポリシー
          </h1>
          <p className="mb-8 text-sm text-gray-500">
            最終更新日: 2025年12月28日
          </p>

          <div className="space-y-6 text-gray-700">
            <section>
              <p className="text-sm leading-relaxed md:text-base">
                Novel（以下「本サービス」）の運営者は、ユーザーの個人情報を以下のとおり取り扱います。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">1. 収集する情報</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed md:text-base">
                <li>メールアドレス（アカウント登録・ログイン用）</li>
                <li>ユーザー名</li>
                <li>
                  ユーザーが入力したコンテンツ（プロジェクト、タスク、メモ等）
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">2. 利用目的</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed md:text-base">
                <li>本サービスの提供・運営</li>
                <li>重要なお知らせの連絡</li>
                <li>サービス改善のための分析</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">3. 第三者提供</h2>
              <p className="text-sm leading-relaxed md:text-base">
                法令に基づく場合を除き、ユーザーの同意なく個人情報を第三者に提供することはありません。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">4. 外部サービス</h2>
              <p className="text-sm leading-relaxed md:text-base">
                本サービスは、データベース・認証基盤として
                <a
                  href="https://supabase.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Supabase
                </a>
                を利用しています。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">5. データの削除</h2>
              <p className="text-sm leading-relaxed md:text-base">
                アカウントを削除すると、関連する個人情報およびユーザーデータは削除されます。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">6. ポリシーの変更</h2>
              <p className="text-sm leading-relaxed md:text-base">
                本ポリシーは予告なく変更される場合があります。変更後は本ページに掲載した時点で効力を生じます。
              </p>
            </section>

            <section className="border-t border-gray-200 pt-6">
              <h2 className="mb-3 text-lg text-gray-900">お問い合わせ</h2>
              <p className="text-sm leading-relaxed md:text-base">
                本ポリシーに関するお問い合わせは、アプリ内のフィードバック機能からお願いします。
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
