import React, { useState } from 'react';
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
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Novel, Hobbit, Design } from '../../../types';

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
  const [content, setContent] = useState(novel.content || '');
  const [showPreview, setShowPreview] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const getLabelColor = (label: string): { bg: string; border: string; text: string } => {
    switch (label) {
      case '学んだ':
        return { bg: '#E8F5E9', border: '#A5D6A7', text: '#2E7D32' };
      case '挑戦':
        return { bg: '#FFF3E0', border: '#FFCC80', text: '#E65100' };
      case 'リトライ':
        return { bg: '#FCE4EC', border: '#F48FB1', text: '#C2185B' };
      case '分析':
        return { bg: '#E1F5FE', border: '#81D4FA', text: '#0277BD' };
      case '達成':
        return { bg: '#F3E5F5', border: '#CE93D8', text: '#6A1B9A' };
      case '感謝':
        return { bg: '#FFF9C4', border: '#FFF59D', text: '#F57F17' };
      default:
        return { bg: '#F5F5F5', border: '#E0E0E0', text: '#666' };
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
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
    <div className="max-w-5xl mx-auto p-4 md:p-12">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4 md:mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="tracking-wide">一覧に戻る</span>
        </button>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100/50 backdrop-blur-sm border border-purple-200/50 rounded-2xl md:rounded-3xl p-4 md:p-8 mb-4 md:mb-6 shadow-md">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3 md:mb-4">
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 mb-2 md:mb-3">
                <h1 className="text-gray-900 text-xl md:text-3xl">{hobbit.title}</h1>
                <span
                  className="px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm tracking-wide inline-block w-fit"
                  style={{
                    backgroundColor: labelColor.bg,
                    color: labelColor.text,
                    border: `1px solid ${labelColor.border}`,
                  }}
                >
                  {novel.label}
                </span>
              </div>
              <h2 className="text-gray-700 mb-2 text-base md:text-xl">{design?.title}</h2>
              {hobbit.description && (
                <p className="text-sm md:text-base text-gray-600 leading-relaxed tracking-wide">
                  {hobbit.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-xs md:text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar className="w-3 h-3 md:w-4 md:h-4" />
              <span>作成: {formatDate(novel.createdAt)}</span>
            </div>
            {novel.updatedAt && (
              <div className="flex items-center gap-2">
                <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                <span>更新: {formatDate(novel.updatedAt)}</span>
              </div>
            )}
            {novel.isPublished && novel.publishedAt && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-green-600" />
                <span className="text-green-600">公開済み: {formatDate(novel.publishedAt)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-4 md:mb-6">
          {!isEditing ? (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1.5 md:gap-2.5 px-4 md:px-6 py-2.5 md:py-3.5 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base"
              >
                <Edit className="w-4 h-4 md:w-5 md:h-5" />
                <span className="tracking-wide">編集</span>
              </button>
              <button
                onClick={handlePublish}
                className={`flex items-center gap-1.5 md:gap-2.5 px-4 md:px-6 py-2.5 md:py-3.5 rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base ${
                  novel.isPublished
                    ? 'bg-gradient-to-r from-gray-500 to-gray-400 text-white'
                    : 'bg-gradient-to-r from-green-500 to-green-400 text-white'
                }`}
              >
                <Globe className="w-4 h-4 md:w-5 md:h-5" />
                <span className="tracking-wide whitespace-nowrap">
                  {novel.isPublished ? '非公開' : '公開'}
                </span>
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-1.5 md:gap-2.5 px-4 md:px-6 py-2.5 md:py-3.5 bg-gradient-to-r from-red-500 to-red-400 text-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base"
              >
                <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                <span className="tracking-wide">削除</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 md:gap-2.5 px-4 md:px-6 py-2.5 md:py-3.5 bg-gradient-to-r from-green-500 to-green-400 text-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base"
              >
                <Save className="w-4 h-4 md:w-5 md:h-5" />
                <span className="tracking-wide">保存</span>
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setContent(novel.content || '');
                }}
                className="flex items-center gap-1.5 md:gap-2.5 px-4 md:px-6 py-2.5 md:py-3.5 bg-gradient-to-r from-gray-500 to-gray-400 text-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base"
              >
                <span className="tracking-wide">キャンセル</span>
              </button>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-1.5 md:gap-2.5 px-4 md:px-6 py-2.5 md:py-3.5 bg-gradient-to-r from-purple-500 to-purple-400 text-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base"
              >
                {showPreview ? (
                  <EyeOff className="w-4 h-4 md:w-5 md:h-5" />
                ) : (
                  <Eye className="w-4 h-4 md:w-5 md:h-5" />
                )}
                <span className="tracking-wide whitespace-nowrap">
                  {showPreview ? 'エディタ' : 'プレビュー'}
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-lg border border-white/60 overflow-hidden">
        {/* Note Section */}
        {novel.note && (
          <div className="p-6 bg-gradient-to-r from-yellow-50 to-yellow-100/50 border-b border-yellow-200/50">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-5 h-5 text-yellow-700" />
              <h3 className="text-yellow-900">振り返りメモ</h3>
            </div>
            <p className="text-gray-700 leading-relaxed tracking-wide">{novel.note}</p>
          </div>
        )}

        {/* Markdown Content */}
        <div className="p-8">
          {isEditing ? (
            <div className="space-y-4">
              {showPreview ? (
                <div className="prose prose-lg max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-gray-900">記事を書く（Markdown形式）</h3>
                      <a
                        href="https://zenn.dev/zenn/articles/markdown-guide"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:text-blue-700 underline tracking-wide"
                      >
                        Markdownガイド
                      </a>
                    </div>
                    <p className="text-sm text-gray-600 tracking-wide">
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
                    className="w-full min-h-[500px] p-6 border-2 border-gray-300 rounded-2xl focus:border-purple-400 focus:outline-none resize-y tracking-wide"
                  />
                </>
              )}
            </div>
          ) : (
            <div className="prose prose-lg max-w-none">
              {content ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
              ) : (
                <div className="text-center py-20 text-gray-400">
                  <Edit className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="tracking-wide">まだ記事が作成されていません</p>
                  <p className="text-sm tracking-wide mt-2">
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
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-blue-100/50 border border-blue-200/50 rounded-3xl p-6 shadow-md">
          <div className="flex items-start gap-4">
            <Share2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-blue-900 mb-2">外部サービス連携（Coming Soon）</h3>
              <p className="text-blue-700 tracking-wide text-sm leading-relaxed">
                将来的に、この記事をZenn、Qiita、noteなどの外部サービスに直接投稿できる機能を追加予定です。
                現在は公開設定のみ利用可能です。
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl text-gray-900 mb-4">記事を削除しますか？</h3>
            <p className="text-gray-600 mb-6">この操作は取り消せません。</p>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base"
              >
                キャンセル
              </button>
              <button
                onClick={() => {
                  onDelete(novel.id);
                  setShowDeleteConfirm(false);
                }}
                className="px-4 py-2 bg-red-500 text-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base"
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
