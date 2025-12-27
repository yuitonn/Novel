import { useAppNavigation } from "@/hooks/useAppNavigation";
import { ArrowLeft } from "lucide-react";

const logoImage = "/images/logo.png";

export function TermsOfService() {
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
            利用規約
          </h1>
          <p className="mb-8 text-sm text-gray-500">
            最終更新日: 2025年12月28日
          </p>

          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="mb-3 text-lg text-gray-900">1. サービス概要</h2>
              <p className="text-sm leading-relaxed md:text-base">
                Novel（以下「本サービス」）は、個人開発による無料のタスク管理アプリケーションです。
                本サービスを利用することで、本規約に同意したものとみなします。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">2. アカウント</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed md:text-base">
                <li>正確な情報でアカウントを登録してください</li>
                <li>アカウント情報は自己責任で管理してください</li>
                <li>アカウントの譲渡・貸与はできません</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">3. 禁止事項</h2>
              <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed md:text-base">
                <li>法令・公序良俗に違反する行為</li>
                <li>サービスの運営を妨害する行為</li>
                <li>不正アクセスを試みる行為</li>
                <li>他のユーザーに迷惑をかける行為</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">4. 免責事項</h2>
              <div className="space-y-2 text-sm leading-relaxed md:text-base">
                <p>
                  本サービスは「現状有姿」で提供され、完全性・正確性・安全性を保証するものではありません。
                </p>
                <p>
                  本サービスの利用により生じた損害について、運営者は一切の責任を負いません。
                </p>
                <p>データのバックアップはユーザーの責任で行ってください。</p>
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">
                5. サービスの変更・停止
              </h2>
              <p className="text-sm leading-relaxed md:text-base">
                運営者は、事前の通知なく本サービスの内容変更、または提供を停止・終了することがあります。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">6. 規約の変更</h2>
              <p className="text-sm leading-relaxed md:text-base">
                本規約は予告なく変更される場合があります。変更後に本サービスを利用した場合、変更後の規約に同意したものとみなします。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-lg text-gray-900">7. 準拠法</h2>
              <p className="text-sm leading-relaxed md:text-base">
                本規約は日本法に準拠します。
              </p>
            </section>

            <section className="border-t border-gray-200 pt-6">
              <h2 className="mb-3 text-lg text-gray-900">お問い合わせ</h2>
              <p className="text-sm leading-relaxed md:text-base">
                本規約に関するお問い合わせは、アプリ内のフィードバック機能からお願いします。
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
