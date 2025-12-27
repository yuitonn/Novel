import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { NovelLabelModal } from "@/features/app/novel";
import type { Hobbit, Novel } from "@/types";
import { LeaveActionModal } from "../LeaveActionModal";

export type HobbitModalType =
  | "novel"
  | "deleteConfirm"
  | "holdDelete"
  | "leaveAction";

interface HobbitModalsProps {
  hobbit: Hobbit;
  openModal: HobbitModalType | null;
  onClose: () => void;
  onDelete: () => void;
  onUpdate: (updates: Partial<Hobbit>) => void;
  onCreateNovel: (novel: Novel) => void;
  onOpenNovelModal?: () => void;
}

/**
 * HobbitModals - Hobbit関連のモーダル群
 */
export function HobbitModals({
  hobbit,
  openModal,
  onClose,
  onDelete,
  onUpdate,
  onCreateNovel,
  onOpenNovelModal,
}: HobbitModalsProps) {
  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdate({ status: "completed" });
    onClose();
  };

  if (!openModal) return null;

  switch (openModal) {
    case "novel":
      return (
        <NovelLabelModal
          designId=""
          hobbitId={hobbit.id}
          onCreateNovel={handleNovelComplete}
          onClose={() => {
            onUpdate({ status: "completed" });
            onClose();
          }}
        />
      );

    case "deleteConfirm":
      return (
        <DeleteConfirmModal
          title={hobbit.title}
          onConfirm={onDelete}
          onCancel={onClose}
        />
      );

    case "holdDelete":
      return (
        <DeleteConfirmModal
          title={hobbit.title}
          onConfirm={() => {
            onUpdate({ status: "deleted" });
            onClose();
          }}
          onCancel={onClose}
        />
      );

    case "leaveAction":
      return (
        <LeaveActionModal
          hobbit={hobbit}
          onClose={onClose}
          onRelease={() => {
            onUpdate({ status: "released" });
            onClose();
          }}
          onComplete={() => {
            // leaveActionを閉じてnovelを開く（selectedHobbitは維持）
            setTimeout(() => onOpenNovelModal?.(), 50);
          }}
        />
      );

    default:
      return null;
  }
}
