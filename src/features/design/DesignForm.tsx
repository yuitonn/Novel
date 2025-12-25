import React, { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";

interface DesignFormProps {
  onSubmit: (data: {
    title: string;
    description?: string;
    items: string[];
  }) => void;
  onCancel: () => void;
}

export function DesignForm({ onSubmit, onCancel }: DesignFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [items, setItems] = useState<string[]>([""]);

  const handleAddItem = () => {
    setItems([...items, ""]);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleUpdateItem = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validItems = items.filter((item) => item.trim());
    if (title.trim() && validItems.length > 0) {
      onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
        items: validItems,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/60 bg-white/95 shadow-2xl backdrop-blur-md">
        <div className="sticky top-0 flex items-center justify-between rounded-t-3xl border-b border-gray-200/50 bg-white/95 p-8 backdrop-blur-md">
          <h2 className="tracking-tight text-gray-900">新規Design</h2>
          <button
            onClick={onCancel}
            className="rounded-xl p-2.5 transition-colors hover:bg-gray-100/80"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="mb-6">
            <label
              htmlFor="title"
              className="mb-3 block text-sm tracking-wide text-gray-700"
            >
              タイトル
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="タスク (必要な作業)"
              required
            />
          </div>

          <div className="mb-8">
            <label
              htmlFor="description"
              className="mb-3 block text-sm tracking-wide text-gray-700"
            >
              説明（任意）
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[100px] w-full rounded-2xl border border-gray-200/50 bg-white px-6 py-4 text-base leading-relaxed tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
              placeholder="手順、条件、疑問点など"
            />
          </div>

          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <label className="text-sm tracking-wide text-gray-700">
                チェックリスト
              </label>
              <button
                type="button"
                onClick={handleAddItem}
                className="flex items-center gap-2 rounded-xl border border-blue-200/50 bg-gradient-to-r from-blue-50 to-blue-100/50 px-5 py-2.5 text-sm tracking-wide text-blue-600 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <Plus className="h-4 w-4" />
                <span>具体的な todo を追加</span>
              </button>
            </div>

            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleUpdateItem(index, e.target.value)}
                    className="flex-1 rounded-2xl border border-gray-200/50 bg-white px-5 py-3.5 text-base tracking-wide shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-300/50"
                    placeholder={`具体的な todo`}
                    required
                  />
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(index)}
                      className="rounded-xl p-3 text-red-600 transition-colors hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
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
