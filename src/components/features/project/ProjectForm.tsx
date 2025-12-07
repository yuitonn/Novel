import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ProjectFormProps {
  onSubmit: (data: { name: string; do: string }) => void;
  onCancel: () => void;
}

export function ProjectForm({ onSubmit, onCancel }: ProjectFormProps) {
  const [name, setName] = useState('');
  const [doText, setDoText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && doText.trim()) {
      onSubmit({ name: name.trim(), do: doText.trim() });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl max-w-lg w-full p-10 border border-white/60">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-gray-900 tracking-tight">新規プロジェクト</h2>
          <button
            onClick={onCancel}
            className="p-2.5 rounded-xl hover:bg-gray-100/80 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="name" className="block text-sm text-gray-700 mb-3 tracking-wide">
              プロジェクト名
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-6 py-4 bg-white rounded-2xl border border-gray-200/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300/50 transition-all text-base tracking-wide"
              placeholder="例: プログラミング学習"
              required
            />
          </div>

          <div className="mb-8">
            <label htmlFor="do" className="block text-sm text-gray-700 mb-3 tracking-wide">
              達成したいこと
            </label>
            <textarea
              id="do"
              value={doText}
              onChange={(e) => setDoText(e.target.value)}
              className="w-full px-6 py-4 bg-white rounded-2xl border border-gray-200/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300/50 transition-all min-h-[140px] text-base tracking-wide leading-relaxed"
              placeholder="例: フロントエンドエンジニアとして転職する"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-base tracking-wide"
            >
              作成
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-8 py-4 bg-gray-100 text-gray-700 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 text-base tracking-wide"
            >
              キャンセル
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
