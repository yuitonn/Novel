import React from 'react';
import { Trash2, FileText } from 'lucide-react';
import type { Design } from '../../../types';

interface DesignCardProps {
  design: Design;
  onDelete: () => void;
}

export function DesignCard({ design, onDelete }: DesignCardProps) {
  return (
    <div className="bg-white/95 backdrop-blur-sm border-2 border-gray-200/50 rounded-3xl p-8 transition-all duration-300 shadow-md hover:shadow-xl">
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5 text-pink-600" />
            <h3 className="text-gray-900 tracking-wide">{design.title}</h3>
          </div>
          {design.description && (
            <p className="text-sm text-gray-600 tracking-wide leading-relaxed ml-8">
              {design.description}
            </p>
          )}
        </div>
        <button
          onClick={onDelete}
          className="p-3 rounded-xl hover:bg-red-100/80 text-red-600 transition-all duration-300 hover:scale-110"
          title="削除"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-gray-600 tracking-wide mb-3">設計項目:</p>
        {design.items.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-3 p-4 rounded-2xl bg-gradient-to-r from-gray-50 to-white border border-gray-200/50"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-pink-500 flex-shrink-0 mt-2"></div>
            <span className="flex-1 text-gray-900 tracking-wide">{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
