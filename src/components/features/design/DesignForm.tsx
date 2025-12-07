import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

interface DesignFormProps {
  onSubmit: (data: { title: string; description?: string; items: string[] }) => void;
  onCancel: () => void;
}

export function DesignForm({ onSubmit, onCancel }: DesignFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState<string[]>(['']);

  const handleAddItem = () => {
    setItems([...items, '']);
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
    const validItems = items.filter(item => item.trim());
    if (title.trim() && validItems.length > 0) {
      onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
        items: validItems,
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/60">
        <div className="flex items-center justify-between p-8 border-b border-gray-200/50 sticky top-0 bg-white/95 backdrop-blur-md rounded-t-3xl">
          <h2 className="text-gray-900 tracking-tight">新規Design</h2>
          <button
            onClick={onCancel}
            className="p-2.5 rounded-xl hover:bg-gray-100/80 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="mb-6">
            <label htmlFor="title" className="block text-sm text-gray-700 mb-3 tracking-wide">
              タイトル
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-6 py-4 bg-white rounded-2xl border border-gray-200/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300/50 transition-all text-base tracking-wide"
              placeholder="タスク (必要な作業)"
              required
            />
          </div>

          <div className="mb-8">
            <label htmlFor="description" className="block text-sm text-gray-700 mb-3 tracking-wide">
              説明（任意）
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-6 py-4 bg-white rounded-2xl border border-gray-200/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300/50 transition-all min-h-[100px] text-base tracking-wide leading-relaxed"
              placeholder="手順、条件、疑問点など"
            />
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm text-gray-700 tracking-wide">チェックリスト</label>
              <button
                type="button"
                onClick={handleAddItem}
                className="flex items-center gap-2 px-5 py-2.5 text-sm bg-gradient-to-r from-blue-50 to-blue-100/50 text-blue-600 rounded-xl border border-blue-200/50 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 tracking-wide"
              >
                <Plus className="w-4 h-4" />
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
                    className="flex-1 px-5 py-3.5 bg-white rounded-2xl border border-gray-200/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300/50 transition-all text-base tracking-wide"
                    placeholder={`具体的な todo`}
                    required
                  />
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(index)}
                      className="p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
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
