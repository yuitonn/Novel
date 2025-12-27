import { ModalContainer, ModalOverlay } from "@/components/Modal";
import type { Hobbit } from "@/types";

interface LeaveActionModalProps {
  hobbit: Hobbit;
  onClose: () => void;
  onRelease: () => void;
  onComplete: () => void;
}

/**
 * LeaveActionModal - リリース/完全完了確認モーダル
 */
export function LeaveActionModal({
  hobbit,
  onClose,
  onRelease,
  onComplete,
}: LeaveActionModalProps) {
  const isReleased = hobbit.status === "released";

  return (
    <ModalOverlay onClose={onClose} zIndex={100000}>
      <ModalContainer size="xs">
        <div className="px-5 py-5">
          <h3 className="dark:text-dark-text mb-2 text-lg text-gray-900">
            {isReleased ? "完全完了しますか？" : "リリース完了しますか？"}
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {isReleased
              ? "このタスクを完全完了にして、Novelを獲得します。"
              : "このタスクをリリース完了状態にします。"}
          </p>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="dark:bg-dark-hover dark:text-dark-text dark:hover:bg-dark-border flex-1 rounded-xl bg-gray-100 py-2 text-sm text-gray-700 transition-all duration-200 hover:bg-gray-200"
            >
              キャンセル
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isReleased) {
                  onComplete();
                } else {
                  onRelease();
                }
              }}
              className="flex-1 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-400 py-2 text-sm text-white shadow-md transition-all duration-200 hover:shadow-lg"
            >
              {isReleased ? "完全完了" : "リリース完了"}
            </button>
          </div>
        </div>
      </ModalContainer>
    </ModalOverlay>
  );
}
