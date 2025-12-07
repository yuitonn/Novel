import React from 'react';
import { PenTool } from 'lucide-react';
import type { Hobbit } from '../../../types';

interface DesignListViewProps {
  projectId: string;
  hobbits: Hobbit[];
  onSelectHobbit: (hobbitId: string) => void;
}

export function DesignListView({ projectId, hobbits, onSelectHobbit }: DesignListViewProps) {
  // Design象限のHobbitのみ表示
  const designHobbits = hobbits.filter((h) => h.projectId === projectId && h.quadrant === 'design');

  return (
    <div className="max-w-5xl mx-auto p-12">
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-100 to-pink-50 rounded-full shadow-lg border border-pink-200/50 mb-4">
          <PenTool className="w-6 h-6 text-pink-600" />
          <h2 className="text-pink-900">設計中のHobbit</h2>
        </div>
        <p className="text-gray-600 tracking-wide">タスクを分解・設計して実行可能にしましょう</p>
      </div>

      {designHobbits.length === 0 ? (
        <div className="text-center py-32 bg-gradient-to-br from-pink-50 to-white border-2 border-dashed border-pink-300 rounded-3xl">
          <PenTool className="w-16 h-16 text-pink-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-2 tracking-wide">まだ設計中のHobbitがありません</p>
          <p className="text-sm text-gray-400 tracking-wide">
            Hobbitマトリクスから設計を開始しましょう
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {designHobbits.map((hobbit) => (
            <button
              key={hobbit.id}
              onClick={() => onSelectHobbit(hobbit.id)}
              className="w-full bg-white/95 backdrop-blur-sm rounded-3xl shadow-lg border border-white/60 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.01] text-left"
            >
              <div className="p-6 bg-gradient-to-r from-pink-50 to-pink-100/50 border-b border-pink-200/50">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-gray-900 flex-1">{hobbit.title}</h3>
                  <div className="px-4 py-2 rounded-full text-sm tracking-wide shadow-sm bg-white/80 text-pink-700 border border-pink-200">
                    Design
                  </div>
                </div>
                {hobbit.description && (
                  <p className="text-pink-700 leading-relaxed tracking-wide">
                    {hobbit.description}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
