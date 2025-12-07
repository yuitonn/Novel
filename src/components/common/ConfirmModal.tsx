import React from 'react';
import { X, LucideIcon } from 'lucide-react';

interface ConfirmModalProps {
  title: string;
  message: string;
  icon?: LucideIcon;
  iconColor?: string;
  iconBgColor?: string;
  confirmText: string;
  confirmButtonClass?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  title,
  message,
  icon: Icon,
  iconColor = 'text-blue-600',
  iconBgColor = 'from-blue-100 to-blue-50',
  confirmText,
  confirmButtonClass = 'bg-gradient-to-r from-blue-500 to-blue-400',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[2000]">
      <div className="bg-white/98 rounded-3xl shadow-2xl border border-white/60 w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="px-8 pt-8 pb-6 border-b border-gray-200/50">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {Icon && (
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${iconBgColor} flex items-center justify-center`}
                >
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
              )}
              <div>
                <h3 className="text-gray-900 tracking-wide">{title}</h3>
              </div>
            </div>
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-6">
          <p className="text-gray-700 tracking-wide leading-relaxed">{message}</p>
        </div>

        {/* Actions */}
        <div className="px-8 pb-8 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-200 tracking-wide"
          >
            キャンセル
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-6 py-3 ${confirmButtonClass} hover:shadow-lg text-white rounded-xl transition-all duration-200 tracking-wide flex items-center justify-center gap-2`}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
