import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import type { Design, Hobbit, Novel } from "@/types";
import {
  Calendar,
  ChevronLeft,
  Edit,
  Eye,
  EyeOff,
  Globe,
  Save,
  Tag,
  Trash2,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useNovelEditor } from "../hooks/useNovelEditor";

interface NovelDetailProps {
  novel: Novel;
  hobbit: Hobbit;
  design?: Design;
  onUpdate: (id: string, updates: Partial<Novel>) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

export function NovelDetail({
  novel,
  hobbit,
  design,
  onUpdate,
  onDelete,
  onBack,
}: NovelDetailProps) {
  const {
    isEditing,
    content,
    showPreview,
    showDeleteConfirm,
    setContent,
    startEditing,
    cancelEditing,
    togglePreview,
    handleSave,
    handleDelete,
    openDeleteConfirm,
    closeDeleteConfirm,
  } = useNovelEditor({ novel, onUpdate, onDelete });

  const labelColor = getLabelColor(novel.label);

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-12">
      <Header
        novel={novel}
        hobbit={hobbit}
        design={design}
        labelColor={labelColor}
        onBack={onBack}
      />

      <ActionButtons
        isEditing={isEditing}
        showPreview={showPreview}
        onStartEditing={startEditing}
        onCancelEditing={cancelEditing}
        onTogglePreview={togglePreview}
        onSave={handleSave}
        onDelete={openDeleteConfirm}
      />

      <ContentSection
        novel={novel}
        isEditing={isEditing}
        showPreview={showPreview}
        content={content}
        onContentChange={setContent}
      />

      {/* 公開機能は将来追加予定のため非表示 */}
      {/* {novel.isPublished && <FutureIntegrationInfo />} */}

      {showDeleteConfirm && (
        <DeleteConfirmModal
          title="この記事"
          message="この操作は取り消せません。"
          onConfirm={handleDelete}
          onCancel={closeDeleteConfirm}
        />
      )}
    </div>
  );
}

// ============================================
// Helper Functions
// ============================================

function getLabelColor(label: string): {
  bg: string;
  border: string;
  text: string;
} {
  switch (label) {
    case "学んだ":
      return { bg: "#E8F5E9", border: "#A5D6A7", text: "#2E7D32" };
    case "挑戦":
      return { bg: "#FFF3E0", border: "#FFCC80", text: "#E65100" };
    case "リトライ":
      return { bg: "#FCE4EC", border: "#F48FB1", text: "#C2185B" };
    case "分析":
      return { bg: "#E1F5FE", border: "#81D4FA", text: "#0277BD" };
    case "達成":
      return { bg: "#F3E5F5", border: "#CE93D8", text: "#6A1B9A" };
    case "感謝":
      return { bg: "#FFF9C4", border: "#FFF59D", text: "#F57F17" };
    default:
      return { bg: "#F5F5F5", border: "#E0E0E0", text: "#666" };
  }
}

function formatDate(timestamp: number) {
  const date = new Date(timestamp);
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ============================================
// Sub Components
// ============================================

interface HeaderProps {
  novel: Novel;
  hobbit: Hobbit;
  design?: Design;
  labelColor: { bg: string; border: string; text: string };
  onBack: () => void;
}

function Header({ novel, hobbit, design, labelColor, onBack }: HeaderProps) {
  return (
    <div className="mb-6 md:mb-8">
      <button
        onClick={onBack}
        className="mb-4 flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900 md:mb-6 dark:text-gray-400 dark:hover:text-gray-100"
      >
        <ChevronLeft className="h-5 w-5" />
        <span className="tracking-wide">一覧に戻る</span>
      </button>

      <div className="mb-4 rounded-2xl border border-purple-200/50 bg-gradient-to-r from-purple-50 to-purple-100/50 p-4 shadow-md backdrop-blur-sm md:mb-6 md:rounded-3xl md:p-8 dark:border-[#3d3358] dark:bg-[#252035] dark:bg-none dark:from-[#252035] dark:to-[#252035]">
        <div className="mb-3 flex flex-col md:mb-4 md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <div className="mb-2 flex flex-col gap-2 md:mb-3 md:flex-row md:items-center md:gap-3">
              <h1 className="text-xl text-gray-900 md:text-3xl dark:text-gray-100">
                {hobbit.title}
              </h1>
              <span
                className="inline-block w-fit rounded-full px-3 py-1.5 text-xs tracking-wide md:px-4 md:py-2 md:text-sm"
                style={{
                  backgroundColor: labelColor.bg,
                  color: labelColor.text,
                  border: `1px solid ${labelColor.border}`,
                }}
              >
                {novel.label}
              </span>
            </div>
            <h2 className="mb-2 text-base text-gray-700 md:text-xl dark:text-gray-300">
              {design?.title}
            </h2>
            {hobbit.description && (
              <p className="text-sm leading-relaxed tracking-wide text-gray-600 md:text-base dark:text-gray-400">
                {hobbit.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 text-xs text-gray-600 md:flex-row md:items-center md:gap-6 md:text-sm dark:text-gray-400">
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3 md:h-4 md:w-4" />
            <span>作成: {formatDate(novel.createdAt)}</span>
          </div>
          {novel.updatedAt && (
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3 md:h-4 md:w-4" />
              <span>更新: {formatDate(novel.updatedAt)}</span>
            </div>
          )}
          {/* 公開機能は将来追加予定のため非表示 */}
          {/* {novel.isPublished && novel.publishedAt && (
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-green-600" />
              <span className="text-green-600">
                公開済み: {formatDate(novel.publishedAt)}
              </span>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}

interface ActionButtonsProps {
  isEditing: boolean;
  showPreview: boolean;
  onStartEditing: () => void;
  onCancelEditing: () => void;
  onTogglePreview: () => void;
  onSave: () => void;
  onDelete: () => void;
}

function ActionButtons({
  isEditing,
  showPreview,
  onStartEditing,
  onCancelEditing,
  onTogglePreview,
  onSave,
  onDelete,
}: ActionButtonsProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 md:mb-6 md:gap-3">
      {!isEditing ? (
        <>
          <button
            onClick={onStartEditing}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
          >
            <Edit className="h-4 w-4 md:h-5 md:w-5" />
            <span className="tracking-wide">編集</span>
          </button>
          {/* 公開機能は将来追加予定 */}
          <button
            disabled
            title="公開機能は近日追加予定です"
            className="flex cursor-not-allowed items-center gap-1.5 rounded-xl bg-gradient-to-r from-gray-300 to-gray-200 px-4 py-2.5 text-sm text-gray-500 opacity-60 shadow-md md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
          >
            <Globe className="h-4 w-4 md:h-5 md:w-5" />
            <span className="tracking-wide whitespace-nowrap">
              公開（準備中）
            </span>
          </button>
          <button
            onClick={onDelete}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-red-500 to-red-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
          >
            <Trash2 className="h-4 w-4 md:h-5 md:w-5" />
            <span className="tracking-wide">削除</span>
          </button>
        </>
      ) : (
        <>
          <button
            onClick={onSave}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-green-500 to-green-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
          >
            <Save className="h-4 w-4 md:h-5 md:w-5" />
            <span className="tracking-wide">保存</span>
          </button>
          <button
            onClick={onCancelEditing}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-gray-500 to-gray-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
          >
            <span className="tracking-wide">キャンセル</span>
          </button>
          <button
            onClick={onTogglePreview}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-purple-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
          >
            {showPreview ? (
              <EyeOff className="h-4 w-4 md:h-5 md:w-5" />
            ) : (
              <Eye className="h-4 w-4 md:h-5 md:w-5" />
            )}
            <span className="tracking-wide whitespace-nowrap">
              {showPreview ? "エディタ" : "プレビュー"}
            </span>
          </button>
        </>
      )}
    </div>
  );
}

interface ContentSectionProps {
  novel: Novel;
  isEditing: boolean;
  showPreview: boolean;
  content: string;
  onContentChange: (content: string) => void;
}

function ContentSection({
  novel,
  isEditing,
  showPreview,
  content,
  onContentChange,
}: ContentSectionProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/95 shadow-lg backdrop-blur-sm dark:border-[#3d3358] dark:bg-[#252035]">
      {novel.note && (
        <div className="border-b border-yellow-200/50 bg-gradient-to-r from-yellow-50 to-yellow-100/50 p-6 dark:border-yellow-500/20 dark:from-yellow-900/30 dark:to-yellow-900/20">
          <div className="mb-2 flex items-center gap-2">
            <Tag className="h-5 w-5 text-yellow-700 dark:text-yellow-400" />
            <h3 className="text-yellow-900 dark:text-yellow-100">
              振り返りメモ
            </h3>
          </div>
          <p className="leading-relaxed tracking-wide text-gray-700 dark:text-gray-300">
            {novel.note}
          </p>
        </div>
      )}

      <div className="p-8">
        {isEditing ? (
          <div className="space-y-4">
            {showPreview ? (
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {content}
                </ReactMarkdown>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-gray-900 dark:text-gray-100">
                      記事を書く（Markdown形式）
                    </h3>
                    <a
                      href="https://zenn.dev/zenn/articles/markdown-guide"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm tracking-wide text-blue-600 underline hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Markdownガイド
                    </a>
                  </div>
                  <p className="text-sm tracking-wide text-gray-600 dark:text-gray-400">
                    Markdown記法が使えます。見出し、リスト、コードブロック、リンクなどが利用可能です。
                  </p>
                </div>
                <textarea
                  value={content}
                  onChange={(e) => onContentChange(e.target.value)}
                  placeholder={MARKDOWN_PLACEHOLDER}
                  className="min-h-[500px] w-full resize-y rounded-2xl border-2 border-gray-300 p-6 tracking-wide focus:border-purple-400 focus:outline-none dark:border-[#3d3358] dark:bg-[#1a1525] dark:text-gray-100 dark:placeholder-gray-500 dark:focus:border-purple-500"
                />
              </>
            )}
          </div>
        ) : (
          <div className="prose prose-lg dark:prose-invert max-w-none">
            {content ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {content}
              </ReactMarkdown>
            ) : (
              <div className="py-20 text-center text-gray-400">
                <Edit className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
                <p className="tracking-wide">まだ記事が作成されていません</p>
                <p className="mt-2 text-sm tracking-wide">
                  「編集」ボタンから記事を書き始めましょう
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// FutureIntegrationInfo は将来の機能追加時に使用予定
// function FutureIntegrationInfo() {
//   return (
//     <div className="mt-8 rounded-3xl border border-blue-200/50 bg-gradient-to-r from-blue-50 to-blue-100/50 p-6 shadow-md">
//       <div className="flex items-start gap-4">
//         <Share2 className="mt-1 h-6 w-6 flex-shrink-0 text-blue-600" />
//         <div>
//           <h3 className="mb-2 text-blue-900">
//             外部サービス連携（Coming Soon）
//           </h3>
//           <p className="text-sm leading-relaxed tracking-wide text-blue-700">
//             将来的に、この記事をZenn、Qiita、noteなどの外部サービスに直接投稿できる機能を追加予定です。
//             現在は公開設定のみ利用可能です。
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

const MARKDOWN_PLACEHOLDER = `# 記事タイトル

## はじめに

ここに内容を書きます。

## 学んだこと

- 箇条書き
- リスト

## コード例

\`\`\`javascript
const example = "コードブロック";
\`\`\`

## まとめ

振り返りをまとめます。`;
