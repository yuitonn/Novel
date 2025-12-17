import React from "react";
import { ArrowLeft } from "lucide-react";

// 画像パスを定数として定義（ローカル開発用）
const logoImage = "/images/logo.png";

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

export function PrivacyPolicyPage({ onBack }: PrivacyPolicyPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="container mx-auto px-4 pt-6 md:px-8 md:pt-8">
        <div className="mb-8 flex items-center justify-between md:mb-12">
          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-gray-600 transition-colors hover:bg-white/50 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>戻る</span>
          </button>
          <img
            src={logoImage}
            alt="for Do Logo"
            className="h-10 w-auto object-contain md:h-14"
          />
          <div className="w-20 md:w-32"></div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto max-w-4xl px-4 py-8 md:px-8 md:py-12">
        <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-xl backdrop-blur-sm md:rounded-3xl md:p-12">
          <h1 className="mb-4 text-3xl text-gray-900 md:mb-6 md:text-4xl">
            プライバシーポリシー
          </h1>
          <p className="mb-8 text-sm text-gray-500 md:mb-12 md:text-base">
            最終更新日: 2025年12月7日
          </p>

          <div className="space-y-8 text-gray-700 md:space-y-10">
            {/* 前文 */}
            <section>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  Novel（以下「本サービス」）の運営者（以下「運営者」）は、本サービスにおける、ユーザーの個人情報の取扱いについて、以下のとおりプライバシーポリシー（以下「本ポリシー」）を定めます。
                </p>
              </div>
            </section>

            {/* 第1条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第1条（収集する情報）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>運営者は、ユーザーから以下の情報を収集します。</p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>氏名、メールアドレス等の登録情報</li>
                  <li>
                    プロジェクト、タスク、メモ等、ユーザーが本サービスに入力したコンテンツ
                  </li>
                  <li>
                    クレジットカード情報（決済サービスStripeを通じて取得。運営者は保存しません）
                  </li>
                  <li>
                    IPアドレス、ブラウザ情報、デバイス情報等のアクセス情報
                  </li>
                  <li>Cookieやその他の技術を用いて収集される情報</li>
                </ul>
              </div>
            </section>

            {/* 第2条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第2条（利用目的）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>運営者は、収集した情報を以下の目的で利用します。</p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>本サービスの提供、維持、保護及び改善のため</li>
                  <li>ユーザーサポートのため</li>
                  <li>本サービスに関する規約等の変更等を通知するため</li>
                  <li>
                    本サービスに関するお知らせ、マーケティング資料等の配信または送信のため
                  </li>
                  <li>
                    メンテナンス、重要なお知らせなど必要に応じた連絡のため
                  </li>
                  <li>
                    利用規約に違反したユーザーや、不正・不当な目的でサービスを利用しようとするユーザーの特定をし、ご利用をお断りするため
                  </li>
                  <li>
                    本サービスの利用状況を分析し、サービス向上に役立てるため
                  </li>
                  <li>上記の利用目的に付随する目的のため</li>
                </ul>
              </div>
            </section>

            {/* 第3条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第3条（第三者提供）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  運営者は、以下のいずれかに該当する場合を除き、ユーザーの同意なく第三者に個人情報を提供することはありません。
                </p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>法令に基づく場合</li>
                  <li>
                    人の生命、身体または財産の保護のために必要がある場合であって、本人の同意を得ることが困難であるとき
                  </li>
                  <li>
                    公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合であって、本人の同意を得ることが困難であるとき
                  </li>
                  <li>
                    国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合であって、本人の同意を得ることにより当該事務の遂行に支障を及ぼすおそれがあるとき
                  </li>
                </ul>
              </div>
            </section>

            {/* 第4条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第4条（外部サービスの利用）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  運営者は、本サービスの提供にあたり、以下の外部サービスを利用しています。これらのサービスには独自のプライバシーポリシーがあり、運営者はそれらに責任を負いません。
                </p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>
                    <strong>Stripe</strong> - 決済処理
                    <br />
                    <span className="text-xs text-gray-500 md:text-sm">
                      クレジットカード情報はStripeによって安全に処理され、運営者はこれを保存しません。
                    </span>
                  </li>
                  <li>
                    <strong>Convex</strong> - データベース及びバックエンド機能
                    <br />
                    <span className="text-xs text-gray-500 md:text-sm">
                      ユーザーデータはConvexのサーバーに保存されます。
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* 第5条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第5条（Cookie等の利用）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  運営者は、ユーザーの利便性向上及びサービスの品質向上のため、Cookieやその他の類似技術を使用することがあります。ユーザーはブラウザの設定により、Cookieの受け取りを拒否することができますが、その場合、本サービスの一部の機能が利用できなくなる可能性があります。
                </p>
              </div>
            </section>

            {/* 第6条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第6条（セキュリティ）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  運営者は、個人情報の紛失、破壊、改ざん及び漏洩などのリスクに対して、技術的及び組織的に合理的な安全対策を講じます。ただし、インターネット通信の特性上、完全なセキュリティを保証することはできません。
                </p>
              </div>
            </section>

            {/* 第7条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第7条（個人情報の開示・訂正・削除）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  1.
                  ユーザーは、運営者が保有する自己の個人情報について、アカウント設定画面から開示、訂正、削除等を行うことができます。
                </p>
                <p>
                  2.
                  アカウントを削除すると、関連する個人情報は削除されます。ただし、法令に基づく保存義務がある場合や、不正行為の防止等の正当な理由がある場合には、一定期間保存することがあります。
                </p>
              </div>
            </section>

            {/* 第8条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第8条（データの保存場所）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  ユーザーの個人情報は、運営者が利用する外部サービス（Convex等）のサーバーに保存されます。これらのサーバーは、日本国外に所在する場合があります。
                </p>
              </div>
            </section>

            {/* 第9条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第9条（未成年者の利用）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  未成年者が本サービスを利用する場合、親権者等の法定代理人の同意を得た上でご利用ください。
                </p>
              </div>
            </section>

            {/* 第10条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第10条（プライバシーポリシーの変更）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  1. 運営者は、必要に応じて本ポリシーを変更することがあります。
                </p>
                <p>
                  2.
                  変更後のプライバシーポリシーは、本サービス上に表示した時点より効力を生じるものとします。
                </p>
                <p>
                  3.
                  重要な変更がある場合には、ユーザーに対して適切な方法で通知します。
                </p>
              </div>
            </section>

            {/* 第11条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第11条（重要なお知らせ）
              </h2>
              <div className="space-y-3 rounded-xl border-2 border-yellow-300 bg-yellow-50 p-4 text-sm leading-relaxed md:rounded-2xl md:p-6 md:text-base">
                <p className="text-base md:text-lg">
                  ⚠️ <strong>個人情報の取り扱いに関する重要な注意事項</strong>
                </p>
                <p>
                  本サービス「for
                  Do」は、個人のタスク管理やプロジェクト管理を目的としたツールです。
                  <strong>
                    個人を特定できる機密情報（PII）や、センシティブな個人データを本サービスに保存することは推奨されません。
                  </strong>
                </p>
                <p>
                  本サービスは、セキュリティ対策を講じていますが、絶対的な安全性を保証するものではありません。ユーザーの責任において、適切な情報管理を行ってください。
                </p>
              </div>
            </section>

            {/* お問い合わせ */}
            <section className="border-t border-gray-200 pt-8">
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                お問い合わせ
              </h2>
              <p className="text-sm leading-relaxed md:text-base">
                本ポリシーに関するお問い合わせは、本サービス内のお問い合わせフォームからお願いいたします。
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
