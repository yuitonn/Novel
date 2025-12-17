import React from "react";
import { X, LucideIcon } from "lucide-react";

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
  iconColor = "text-blue-600",
  iconBgColor = "from-blue-100 to-blue-50",
  confirmText,
  confirmButtonClass = "bg-gradient-to-r from-blue-500 to-blue-400",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white/98 mx-4 w-full max-w-md overflow-hidden rounded-3xl border border-white/60 shadow-2xl">
        {/* Header */}
        <div className="border-b border-gray-200/50 px-8 pb-6 pt-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {Icon && (
                <div
                  className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${iconBgColor} flex items-center justify-center`}
                >
                  <Icon className={`h-6 w-6 ${iconColor}`} />
                </div>
              )}
              <div>
                <h3 className="tracking-wide text-gray-900">{title}</h3>
              </div>
            </div>
            <button
              onClick={onCancel}
              className="rounded-xl p-2 transition-colors hover:bg-gray-100"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-6">
          <p className="leading-relaxed tracking-wide text-gray-700">
            {message}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 px-8 pb-8">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl bg-gray-100 px-6 py-3 tracking-wide text-gray-700 transition-all duration-200 hover:bg-gray-200"
          >
            キャンセル
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-6 py-3 ${confirmButtonClass} flex items-center justify-center gap-2 rounded-xl tracking-wide text-white transition-all duration-200 hover:shadow-lg`}
          >
            {Icon && <Icon className="h-4 w-4" />}
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
