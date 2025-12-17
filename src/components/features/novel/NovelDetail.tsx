import React, { useState } from "react";
import {
  Edit,
  Save,
  Eye,
  EyeOff,
  Share2,
  Calendar,
  Tag,
  ChevronLeft,
  Globe,
  Trash2,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Novel, Hobbit, Design } from "../../../types";

interface NovelDetailProps {
  novel: Novel;
  hobbit: Hobbit;
  design?: Design; // オプショナルに変更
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
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(novel.content || "");
  const [showPreview, setShowPreview] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const getLabelColor = (
    label: string
  ): { bg: string; border: string; text: string } => {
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
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleSave = () => {
    onUpdate(novel.id, {
      content,
      updatedAt: Date.now(),
    });
    setIsEditing(false);
  };

  const handlePublish = () => {
    onUpdate(novel.id, {
      isPublished: !novel.isPublished,
      publishedAt: !novel.isPublished ? Date.now() : novel.publishedAt,
      updatedAt: Date.now(),
    });
  };

  const labelColor = getLabelColor(novel.label);

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-12">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900 md:mb-6"
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="tracking-wide">一覧に戻る</span>
        </button>

        <div className="mb-4 rounded-2xl border border-purple-200/50 bg-gradient-to-r from-purple-50 to-purple-100/50 p-4 shadow-md backdrop-blur-sm md:mb-6 md:rounded-3xl md:p-8">
          <div className="mb-3 flex flex-col md:mb-4 md:flex-row md:items-start md:justify-between">
            <div className="flex-1">
              <div className="mb-2 flex flex-col gap-2 md:mb-3 md:flex-row md:items-center md:gap-3">
                <h1 className="text-xl text-gray-900 md:text-3xl">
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
              <h2 className="mb-2 text-base text-gray-700 md:text-xl">
                {design?.title}
              </h2>
              {hobbit.description && (
                <p className="text-sm leading-relaxed tracking-wide text-gray-600 md:text-base">
                  {hobbit.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs text-gray-600 md:flex-row md:items-center md:gap-6 md:text-sm">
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
            {novel.isPublished && novel.publishedAt && (
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-green-600" />
                <span className="text-green-600">
                  公開済み: {formatDate(novel.publishedAt)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mb-4 flex flex-wrap items-center gap-2 md:mb-6 md:gap-3">
          {!isEditing ? (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
              >
                <Edit className="h-4 w-4 md:h-5 md:w-5" />
                <span className="tracking-wide">編集</span>
              </button>
              <button
                onClick={handlePublish}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base ${
                  novel.isPublished
                    ? "bg-gradient-to-r from-gray-500 to-gray-400 text-white"
                    : "bg-gradient-to-r from-green-500 to-green-400 text-white"
                }`}
              >
                <Globe className="h-4 w-4 md:h-5 md:w-5" />
                <span className="whitespace-nowrap tracking-wide">
                  {novel.isPublished ? "非公開" : "公開"}
                </span>
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-red-500 to-red-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
              >
                <Trash2 className="h-4 w-4 md:h-5 md:w-5" />
                <span className="tracking-wide">削除</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-green-500 to-green-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
              >
                <Save className="h-4 w-4 md:h-5 md:w-5" />
                <span className="tracking-wide">保存</span>
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setContent(novel.content || "");
                }}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-gray-500 to-gray-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
              >
                <span className="tracking-wide">キャンセル</span>
              </button>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-purple-400 px-4 py-2.5 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5 md:text-base"
              >
                {showPreview ? (
                  <EyeOff className="h-4 w-4 md:h-5 md:w-5" />
                ) : (
                  <Eye className="h-4 w-4 md:h-5 md:w-5" />
                )}
                <span className="whitespace-nowrap tracking-wide">
                  {showPreview ? "エディタ" : "プレビュー"}
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/95 shadow-lg backdrop-blur-sm">
        {/* Note Section */}
        {novel.note && (
          <div className="border-b border-yellow-200/50 bg-gradient-to-r from-yellow-50 to-yellow-100/50 p-6">
            <div className="mb-2 flex items-center gap-2">
              <Tag className="h-5 w-5 text-yellow-700" />
              <h3 className="text-yellow-900">振り返りメモ</h3>
            </div>
            <p className="leading-relaxed tracking-wide text-gray-700">
              {novel.note}
            </p>
          </div>
        )}

        {/* Markdown Content */}
        <div className="p-8">
          {isEditing ? (
            <div className="space-y-4">
              {showPreview ? (
                <div className="prose prose-lg max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {content}
                  </ReactMarkdown>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-gray-900">
                        記事を書く（Markdown形式）
                      </h3>
                      <a
                        href="https://zenn.dev/zenn/articles/markdown-guide"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm tracking-wide text-blue-600 underline hover:text-blue-700"
                      >
                        Markdownガイド
                      </a>
                    </div>
                    <p className="text-sm tracking-wide text-gray-600">
                      Markdown記法が使えます。見出し、リスト、コードブロック、リンクなどが利用可能です。
                    </p>
                  </div>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={`# 記事タイトル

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

振り返りをまとめます。`}
                    className="min-h-[500px] w-full resize-y rounded-2xl border-2 border-gray-300 p-6 tracking-wide focus:border-purple-400 focus:outline-none"
                  />
                </>
              )}
            </div>
          ) : (
            <div className="prose prose-lg max-w-none">
              {content ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {content}
                </ReactMarkdown>
              ) : (
                <div className="py-20 text-center text-gray-400">
                  <Edit className="mx-auto mb-4 h-16 w-16 text-gray-300" />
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

      {/* Future Integration Info */}
      {novel.isPublished && (
        <div className="mt-8 rounded-3xl border border-blue-200/50 bg-gradient-to-r from-blue-50 to-blue-100/50 p-6 shadow-md">
          <div className="flex items-start gap-4">
            <Share2 className="mt-1 h-6 w-6 flex-shrink-0 text-blue-600" />
            <div>
              <h3 className="mb-2 text-blue-900">
                外部サービス連携（Coming Soon）
              </h3>
              <p className="text-sm leading-relaxed tracking-wide text-blue-700">
                将来的に、この記事をZenn、Qiita、noteなどの外部サービスに直接投稿できる機能を追加予定です。
                現在は公開設定のみ利用可能です。
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <h3 className="mb-4 text-xl text-gray-900">記事を削除しますか？</h3>
            <p className="mb-6 text-gray-600">この操作は取り消せません。</p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="rounded-xl bg-gray-300 px-4 py-2 text-sm text-gray-700 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:rounded-2xl md:text-base"
              >
                キャンセル
              </button>
              <button
                onClick={() => {
                  onDelete(novel.id);
                  setShowDeleteConfirm(false);
                }}
                className="rounded-xl bg-red-500 px-4 py-2 text-sm text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:rounded-2xl md:text-base"
              >
                削除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
