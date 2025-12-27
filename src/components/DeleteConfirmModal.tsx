import { Trash2, X } from "lucide-react";
import { ModalContainer, ModalOverlay } from "./Modal";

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
    <ModalOverlay onClose={onCancel} zIndex={2000}>
      <ModalContainer size="md">
        <div className="dark:border-dark-border border-b border-gray-200/50 px-8 pb-6 pt-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-100 to-red-50 dark:from-red-900/40 dark:to-red-800/30">
                <Trash2 className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="dark:text-dark-text tracking-wide text-gray-900">
                削除確認
              </h3>
            </div>
            <button
              onClick={onCancel}
              className="dark:hover:bg-dark-hover rounded-xl p-2 transition-colors hover:bg-gray-100"
            >
              <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>
        <div className="px-8 py-6">
          <p className="leading-relaxed tracking-wide text-gray-700 dark:text-gray-300">
            <span className="dark:text-dark-text text-gray-900">"{title}"</span>
            を削除しますか？
          </p>
          {message && (
            <p className="mt-3 text-sm leading-relaxed tracking-wide text-gray-600 dark:text-gray-400">
              {message}
            </p>
          )}
        </div>
        <div className="flex gap-3 px-8 pb-8">
          <button
            onClick={onCancel}
            className="dark:bg-dark-hover dark:text-dark-text dark:hover:bg-dark-border flex-1 rounded-xl bg-gray-100 px-6 py-3 tracking-wide text-gray-700 transition-all duration-200 hover:bg-gray-200"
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
      </ModalContainer>
    </ModalOverlay>
  );
}
