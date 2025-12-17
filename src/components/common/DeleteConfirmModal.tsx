import React from "react";
import { Trash2, X } from "lucide-react";

interface DeleteConfirmModalProps {
  title: string;
  message?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmModal({
  title,
  message,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white/98 mx-4 w-full max-w-md overflow-hidden rounded-3xl border border-white/60 shadow-2xl">
        {/* Header */}
        <div className="border-b border-gray-200/50 px-8 pb-6 pt-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-100 to-red-50">
                <Trash2 className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="tracking-wide text-gray-900">削除確認</h3>
                <p className="mt-1 text-sm text-gray-500">
                  この操作は取り消せません
                </p>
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
            <span className="text-gray-900">&quot;{title}&quot;</span>
            を削除しますか？
          </p>
          {message && (
            <p className="mt-3 text-sm leading-relaxed tracking-wide text-gray-600">
              {message}
            </p>
          )}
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
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-red-400 px-6 py-3 tracking-wide text-white transition-all duration-200 hover:shadow-lg"
          >
            <Trash2 className="h-4 w-4" />
            削除する
          </button>
        </div>
      </div>
    </div>
  );
}
