import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { QUADRANTS } from '../../../constants/quadrants';
import type { QuadrantType } from '../../../types';

interface HobbitFormProps {
  initialQuadrant: QuadrantType;
  onSubmit: (data: {
    title: string;
    description?: string;
    quadrant: QuadrantType;
    designs?: Array<{ title: string; items: string[] }>;
  }) => void;
  onCancel: () => void;
}

export function HobbitForm({ initialQuadrant, onSubmit, onCancel }: HobbitFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [quadrant, setQuadrant] = useState<QuadrantType>(initialQuadrant);

  const [designs, setDesigns] = useState<Array<{ title: string; items: string[] }>>([
    { title: '', items: [''] },
  ]);

  const handleAddDesign = () => {
    setDesigns([...designs, { title: '', items: [''] }]);
  };

  const handleRemoveDesign = (index: number) => {
    setDesigns(designs.filter((_, i) => i !== index));
  };

  const handleUpdateDesignTitle = (index: number, value: string) => {
    const newDesigns = [...designs];
    newDesigns[index].title = value;
    setDesigns(newDesigns);
  };

  const handleAddItem = (designIndex: number) => {
    const newDesigns = [...designs];
    newDesigns[designIndex].items.push('');
    setDesigns(newDesigns);
  };

  const handleRemoveItem = (designIndex: number, itemIndex: number) => {
    const newDesigns = [...designs];
    newDesigns[designIndex].items = newDesigns[designIndex].items.filter((_, i) => i !== itemIndex);
    setDesigns(newDesigns);
  };

  const handleUpdateItem = (designIndex: number, itemIndex: number, value: string) => {
    const newDesigns = [...designs];
    newDesigns[designIndex].items[itemIndex] = value;
    setDesigns(newDesigns);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      if (quadrant === 'action') {
        const validDesigns = designs
          .filter((d) => d.title.trim() && d.items.some((i) => i.trim()))
          .map((d) => ({
            title: d.title.trim(),
            items: d.items.filter((i) => i.trim()),
          }));

        if (validDesigns.length === 0) {
          alert('Action象限にはDesignが必要です。');
          return;
        }

        onSubmit({
          title: title.trim(),
          description: description.trim() || undefined,
          quadrant,
          designs: validDesigns,
        });
      } else {
        onSubmit({
          title: title.trim(),
          description: description.trim() || undefined,
          quadrant,
        });
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-10 border border-white/60">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-gray-900 tracking-tight">新規Hobbit</h2>
          <button
            onClick={onCancel}
            className="p-2.5 rounded-xl hover:bg-gray-100/80 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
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
              placeholder="例: A機能を実装する"
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="description" className="block text-sm text-gray-700 mb-3 tracking-wide">
              説明（任意）
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-6 py-4 bg-white rounded-2xl border border-gray-200/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300/50 transition-all min-h-[100px] text-base tracking-wide leading-relaxed"
              placeholder="詳細な説明"
            />
          </div>

          <div className="mb-8">
            <label className="block text-sm text-gray-700 mb-4 tracking-wide">象限</label>
            <div className="grid grid-cols-2 gap-4">
              {Object.values(QUADRANTS).map((q: any) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuadrant(q.id)}
                  className={`
                    px-6 py-4 rounded-2xl border-2 transition-all duration-300
                    ${quadrant === q.id ? 'ring-2 ring-offset-2 shadow-lg scale-105' : 'hover:scale-[1.02] shadow-sm'}
                  `}
                  style={{
                    backgroundColor: quadrant === q.id ? q.bgColor : 'white',
                    borderColor: q.borderColor,
                  }}
                >
                  <span className="text-base tracking-wide">{q.label}</span>
                </button>
              ))}
            </div>
          </div>

          {quadrant === 'action' && (
            <div
              className="mb-8 p-6 rounded-2xl border-2 shadow-sm"
              style={{ backgroundColor: '#FCE4EC', borderColor: '#F8BBD0' }}
            >
              <div className="flex items-center justify-between mb-5">
                <label className="text-sm text-gray-700 tracking-wide">Design（必須）</label>
                <button
                  type="button"
                  onClick={handleAddDesign}
                  className="flex items-center gap-2.5 px-5 py-2.5 text-sm bg-white rounded-xl border border-pink-200/50 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 tracking-wide"
                >
                  <Plus className="w-4 h-4" />
                  <span>タスクを追加</span>
                </button>
              </div>

              <div className="space-y-5">
                {designs.map((design, designIndex) => (
                  <div
                    key={designIndex}
                    className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl border border-pink-200/50 shadow-sm"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <input
                        type="text"
                        value={design.title}
                        onChange={(e) => handleUpdateDesignTitle(designIndex, e.target.value)}
                        className="flex-1 px-5 py-3 border border-gray-200/50 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-300/50 transition-all text-base tracking-wide"
                        placeholder={`タスク (必要な作業)`}
                        required
                      />
                      {designs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveDesign(designIndex)}
                          className="p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-3 mb-4">
                      {design.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center gap-3">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) =>
                              handleUpdateItem(designIndex, itemIndex, e.target.value)
                            }
                            className="flex-1 px-5 py-3 border border-gray-200/50 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-300/50 transition-all text-base tracking-wide"
                            placeholder={`具体的な todo`}
                            required
                          />
                          {design.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(designIndex, itemIndex)}
                              className="p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddItem(designIndex)}
                      className="text-sm text-pink-600 hover:text-pink-700 px-3 py-2 rounded-lg hover:bg-pink-50/50 transition-colors tracking-wide"
                    >
                      + 具体的な todo を追加
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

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
