import React, { useState } from "react";
import { X } from "lucide-react";

interface ProjectFormProps {
  onSubmit: (data: { name: string; do: string }) => void;
  onCancel: () => void;
}

export function ProjectForm({ onSubmit, onCancel }: ProjectFormProps) {
  const [name, setName] = useState("");
  const [doText, setDoText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && doText.trim()) {
      onSubmit({ name: name.trim(), do: doText.trim() });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl border border-white/60 bg-white/95 p-10 shadow-2xl backdrop-blur-md">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="tracking-tight text-gray-900">新規プロジェクト</h2>
          <button
            onClick={onCancel}
            className="rounded-xl p-2.5 transition-colors hover:bg-gray-100/80"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label
              htmlFor="name"
              className="mb-3 block text-sm tracking-wide text-gray-700"
            >
              プロジェクト名
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="例: プログラミング学習"
              required
            />
          </div>

          <div className="mb-8">
            <label
              htmlFor="do"
              className="mb-3 block text-sm tracking-wide text-gray-700"
            >
              達成したいこと
            </label>
            <textarea
              id="do"
              value={doText}
              onChange={(e) => setDoText(e.target.value)}
              className="min-h-[140px] w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base leading-relaxed tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="例: フロントエンドエンジニアとして転職する"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-400 px-8 py-4 text-base tracking-wide text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              作成
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 rounded-2xl bg-gray-100 px-8 py-4 text-base tracking-wide text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
            >
              キャンセル
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
