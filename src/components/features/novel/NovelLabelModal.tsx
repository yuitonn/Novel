import React, { useState } from 'react';
import { X } from 'lucide-react';
import { NOVEL_LABELS } from '../../../constants/labels';
import type { NovelLabelType, Novel } from '../../../types';

interface NovelLabelModalProps {
  designId: string;
  hobbitId: string;
  onClose: () => void;
  onCreateNovel: (novel: Novel) => void;
}

export function NovelLabelModal({ designId, hobbitId, onClose, onCreateNovel }: NovelLabelModalProps) {
  const [selectedLabel, setSelectedLabel] = useState<NovelLabelType | null>(null);
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedLabel) {
      const newNovel: Novel = {
        id: Date.now().toString(),
        designId,
        hobbitId,
        label: selectedLabel,
        note: note.trim() || undefined,
        content: '', // 空の記事コンテンツ
        isPublished: false, // デフォルトは非公開
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      onCreateNovel(newNovel);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full border border-white/60 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-200/50">
          <div>
            <h2 className="text-gray-900 mb-1">振り返りを記録</h2>
            <p className="text-sm text-gray-600 tracking-wide">完了おめでとうございます！</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <div className="mb-5">
            <label className="block text-gray-700 mb-2 tracking-wide">ラベルを選択</label>
            <div className="grid grid-cols-2 gap-2">
              {NOVEL_LABELS.map((label) => (
                <button
                  key={label.id}
                  type="button"
                  onClick={() => setSelectedLabel(label.id)}
                  className={`px-3 py-2.5 rounded-xl transition-all duration-200 tracking-wide ${
                    selectedLabel === label.id
                      ? `${label.color} ${label.textColor} ring-2 ring-offset-2 shadow-lg scale-105`
                      : 'bg-gradient-to-br from-gray-100 to-gray-50 text-gray-700 hover:from-gray-200 hover:to-gray-100 hover:scale-105'
                  }`}
                >
                  {label.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <label htmlFor="note" className="block text-gray-700 mb-2 tracking-wide">
              メモ（任意）
            </label>
            <textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px] tracking-wide resize-none"
              placeholder="気づきや学びを記録しましょう"
            />
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="submit"
              disabled={!selectedLabel}
              className={`w-full px-5 py-3 rounded-xl transition-all duration-200 tracking-wide ${
                selectedLabel
                  ? 'bg-gradient-to-r from-blue-500 to-blue-400 text-white hover:shadow-lg hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              記録する
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full px-5 py-2.5 bg-white text-gray-600 rounded-xl hover:bg-gray-50 transition-all duration-200 tracking-wide border border-gray-300"
            >
              後で記録する
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
