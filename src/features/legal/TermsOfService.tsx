import { useAppNavigation } from "@/hooks/useAppNavigation";
import { ArrowLeft } from "lucide-react";

const logoImage = "/images/logo.png";

/**
 * TermsOfService - 利用規約コンポーネント
 * Requirements: 6.1, 6.3
 */
export function TermsOfService() {
  const { goBack } = useAppNavigation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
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
            利用規約
          </h1>
          <p className="mb-8 text-sm text-gray-500 md:mb-12 md:text-base">
            最終更新日: 2025年12月7日
          </p>

          <div className="space-y-8 text-gray-700 md:space-y-10">
            {/* 第1条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第1条（適用）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  1.
                  本規約は、本サービスの提供条件及び本サービスの利用に関する運営者とユーザーとの間の権利義務関係を定めることを目的とし、ユーザーと運営者との間の本サービスの利用に関わる一切の関係に適用されます。
                </p>
                <p>
                  2.
                  ユーザーは、本サービスを利用することにより、本規約の全ての記載内容について同意したものとみなされます。
                </p>
              </div>
            </section>

            {/* 第2条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第2条（定義）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  本規約において使用する以下の用語は、各々以下に定める意味を有するものとします。
                </p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>
                    「本サービス」とは、「Novel」という名称のタスク管理アプリケーション及び関連するサービスを意味します。
                  </li>
                  <li>
                    「ユーザー」とは、本規約に同意の上、本サービスを利用する全ての方を意味します。
                  </li>
                  <li>
                    「運営者」とは、本サービスを運営する個人事業者を意味します。
                  </li>
                  <li>
                    「ユーザーデータ」とは、ユーザーが本サービスを利用して登録、送信するあらゆる情報を意味します。
                  </li>
                </ul>
              </div>
            </section>

            {/* 第3条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第3条（アカウント登録）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  1.
                  ユーザーは、本サービスを利用するにあたり、正確かつ最新の情報を提供するものとします。
                </p>
                <p>
                  2.
                  ユーザーは、自己の責任において、本サービスのアカウント情報を管理するものとします。
                </p>
                <p>
                  3.
                  ユーザーは、いかなる場合にも、アカウントを第三者に譲渡または貸与することはできません。
                </p>
              </div>
            </section>

            {/* 第4条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第4条（料金及び支払い）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  1.
                  本サービスは、月額プラン（¥200/月）及び買い切りプラン（¥3,500）を提供します。
                </p>
                <p>
                  2.
                  新規ユーザーには2ヶ月の無料トライアル期間が提供されます。トライアル期間中にキャンセルした場合、料金は発生しません。
                </p>
                <p>
                  3.
                  月額プランは、トライアル期間終了後、毎月自動的に課金されます。
                </p>
                <p>
                  4.
                  買い切りプランは、トライアル期間終了後、一括で課金されます。
                </p>
                <p>5. 決済はStripeを通じて安全に処理されます。</p>
                <p>
                  6.
                  一度お支払いいただいた料金は、理由の如何を問わず返金いたしません。
                </p>
              </div>
            </section>

            {/* 第5条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第5条（解約）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  1. ユーザーは、月額プランをいつでも解約することができます。
                </p>
                <p>2. 解約手続きは、アカウント設定から行うことができます。</p>
                <p>
                  3.
                  解約後も、既にお支払いいただいた期間中は本サービスをご利用いただけます。
                </p>
                <p>4. 買い切りプランに解約の概念はありません。</p>
              </div>
            </section>

            {/* 第6条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第6条（禁止事項）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  ユーザーは、本サービスの利用にあたり、以下の行為をしてはなりません。
                </p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>法令または公序良俗に違反する行為</li>
                  <li>犯罪行為に関連する行為</li>
                  <li>
                    運営者、本サービスの他のユーザー、または第三者の知的財産権を侵害する行為
                  </li>
                  <li>
                    運営者のサーバーまたはネットワークの機能を破壊したり、妨害したりする行為
                  </li>
                  <li>本サービスの運営を妨害するおそれのある行為</li>
                  <li>不正アクセスをし、またはこれを試みる行為</li>
                  <li>
                    他のユーザーに関する個人情報等を収集または蓄積する行為
                  </li>
                  <li>不正な目的を持って本サービスを利用する行為</li>
                  <li>
                    本サービスの他のユーザーまたは第三者に不利益、損害、不快感を与える行為
                  </li>
                  <li>その他、運営者が不適切と判断する行為</li>
                </ul>
              </div>
            </section>

            {/* 第7条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第7条（サービスの停止等）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  運営者は、以下のいずれかの事由があると判断した場合、ユーザーに事前に通知することなく本サービスの全部または一部の提供を停止または中断することができるものとします。
                </p>
                <ul className="list-disc space-y-2 pl-6">
                  <li>
                    本サービスにかかるコンピュータシステムの保守点検または更新を行う場合
                  </li>
                  <li>
                    地震、落雷、火災、停電または天災などの不可抗力により、本サービスの提供が困難となった場合
                  </li>
                  <li>コンピュータまたは通信回線等が事故により停止した場合</li>
                  <li>その他、運営者が本サービスの提供が困難と判断した場合</li>
                </ul>
              </div>
            </section>

            {/* 第8条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第8条（免責事項）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  1.
                  運営者は、本サービスに事実上または法律上の瑕疵（安全性、信頼性、正確性、完全性、有効性、特定の目的への適合性、セキュリティなどに関する欠陥、エラーやバグ、権利侵害などを含みます。）がないことを保証するものではありません。
                </p>
                <p>
                  2.
                  運営者は、本サービスに起因してユーザーに生じたあらゆる損害について一切の責任を負いません。
                </p>
                <p>
                  3.
                  本サービスは「現状有姿」で提供され、明示または黙示を問わず、いかなる保証も伴わないものとします。
                </p>
              </div>
            </section>

            {/* 第9条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第9条（利用規約の変更）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>
                  1.
                  運営者は、必要と判断した場合には、ユーザーに通知することなくいつでも本規約を変更することができるものとします。
                </p>
                <p>
                  2.
                  変更後の本規約は、本サービス上に表示した時点より効力を生じるものとします。
                </p>
                <p>
                  3.
                  本規約の変更後、本サービスの利用を開始した場合には、当該ユーザーは変更後の規約に同意したものとみなします。
                </p>
              </div>
            </section>

            {/* 第10条 */}
            <section>
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                第10条（準拠法・裁判管轄）
              </h2>
              <div className="space-y-3 text-sm leading-relaxed md:text-base">
                <p>1. 本規約の解釈にあたっては、日本法を準拠法とします。</p>
                <p>
                  2.
                  本サービスに関して紛争が生じた場合には、運営者の本店所在地を管轄する裁判所を専属的合意管轄とします。
                </p>
              </div>
            </section>

            {/* お問い合わせ */}
            <section className="border-t border-gray-200 pt-8">
              <h2 className="mb-4 text-xl text-gray-900 md:text-2xl">
                お問い合わせ
              </h2>
              <p className="text-sm leading-relaxed md:text-base">
                本規約に関するお問い合わせは、本サービス内のお問い合わせフォームからお願いいたします。
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
