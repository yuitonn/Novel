import { Trash2 } from "lucide-react";

interface DangerZoneProps {
  showDeleteConfirm: boolean;
  setShowDeleteConfirm: (value: boolean) => void;
  handleDeleteAccount: () => void;
  isDeleting?: boolean;
  onCloseConfirm?: () => void;
}

export function DangerZone({
  showDeleteConfirm,
  setShowDeleteConfirm,
  handleDeleteAccount,
  isDeleting = false,
  onCloseConfirm,
}: DangerZoneProps) {
  const handleClose = () => {
    if (onCloseConfirm) {
      onCloseConfirm();
    } else {
      setShowDeleteConfirm(false);
    }
  };

  return (
    <details className="group">
      <summary className="cursor-pointer list-none">
        <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-4 backdrop-blur-sm transition-colors hover:bg-gray-100/80 dark:border-[#3d3358] dark:bg-[#3a3055]/50 dark:hover:bg-[#3a3055]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trash2 className="h-4 w-4 text-gray-500 dark:text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-300">
                アカウント削除
              </span>
            </div>
            <span className="text-gray-400 transition-transform group-open:rotate-180">
              ▼
            </span>
          </div>
        </div>
      </summary>

      <div className="mt-3 rounded-xl border border-red-200 bg-red-50/60 p-4 backdrop-blur-sm md:p-5 dark:border-red-500/30 dark:bg-red-900/20">
        <p className="mb-3 text-xs text-red-700 md:text-sm dark:text-red-300">
          アカウントを削除すると、すべてのデータが完全に削除され、復元できません。
        </p>

        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full rounded-lg border border-red-300 bg-red-100 px-3 py-2 text-xs text-red-700 transition-colors hover:bg-red-200 md:text-sm dark:border-red-500/30 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-900/50"
          >
            アカウントを削除
          </button>
        ) : (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-red-800 md:text-sm dark:text-red-200">
              本当に削除しますか？
            </p>
            <div className="flex gap-2">
              <button
                onClick={handleDeleteAccount}
                disabled={isDeleting}
                className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs text-white transition-colors hover:bg-red-700 disabled:opacity-50 md:text-sm"
              >
                {isDeleting ? "削除中..." : "削除する"}
              </button>
              <button
                onClick={handleClose}
                disabled={isDeleting}
                className="flex-1 rounded-lg bg-gray-200 px-3 py-2 text-xs text-gray-700 transition-colors hover:bg-gray-300 disabled:opacity-50 md:text-sm dark:bg-[#3a3055] dark:text-gray-100 dark:hover:bg-[#4a4068]"
              >
                キャンセル
              </button>
            </div>
          </div>
        )}
      </div>
    </details>
  );
}
