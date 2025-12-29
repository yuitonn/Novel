import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { ModalContainer, ModalOverlay } from "@/components/Modal";
import type { Design, Hobbit } from "@/types";
import { ArrowRight, CheckCircle, PenTool, Plus, X } from "lucide-react";
import { useDesignView } from "../hooks/useDesignView";
import { DesignCard } from "./DesignCard";
import { DesignForm } from "./DesignForm";

interface DesignViewProps {
  hobbitId: string;
  hobbit: Hobbit;
  designs: Design[];
  onCreateDesign: (design: Design) => void;
  onDeleteDesign: (id: string) => void;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
}

export function DesignView({
  hobbitId,
  hobbit,
  designs,
  onCreateDesign,
  onDeleteDesign,
  onUpdateHobbit,
}: DesignViewProps) {
  const {
    isFormOpen,
    isDeleteModalOpen,
    isMoveToActionModalOpen,
    designToDelete,
    handleCreate,
    handleMoveToAction,
    handleConfirmMoveToAction,
    handleDeleteDesign,
    handleConfirmDelete,
    openForm,
    closeForm,
    closeDeleteModal,
    closeMoveToActionModal,
  } = useDesignView({
    hobbitId,
    designs,
    onCreateDesign,
    onDeleteDesign,
    onUpdateHobbit,
  });

  return (
    <div className="mx-auto max-w-4xl p-4 md:p-8">
      <HobbitHeader hobbit={hobbit} />

      <DesignHeader onAddDesign={openForm} />

      <DesignList designs={designs} onDeleteDesign={handleDeleteDesign} />

      {designs.length > 0 && (
        <MoveToActionSection onMoveToAction={handleMoveToAction} />
      )}

      {isFormOpen && (
        <DesignForm onSubmit={handleCreate} onCancel={closeForm} />
      )}

      {isDeleteModalOpen && designToDelete && (
        <DeleteConfirmModal
          title={designToDelete.title}
          onConfirm={handleConfirmDelete}
          onCancel={closeDeleteModal}
        />
      )}

      {isMoveToActionModalOpen && (
        <ModalOverlay onClose={closeMoveToActionModal} zIndex={2000}>
          <ModalContainer size="md">
            <div className="border-b border-gray-200/50 px-8 pt-8 pb-6 dark:border-[#3d3358]">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/50 dark:to-blue-900/30">
                    <ArrowRight className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="tracking-wide text-gray-900 dark:text-gray-100">
                    Actionに移動
                  </h3>
                </div>
                <button
                  onClick={closeMoveToActionModal}
                  className="rounded-xl p-2 transition-colors hover:bg-gray-100 dark:hover:bg-[#3a3055]"
                >
                  <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                </button>
              </div>
            </div>
            <div className="px-8 py-6">
              <p className="leading-relaxed tracking-wide text-gray-700 dark:text-gray-300">
                設計を完了してActionに移動しますか？
              </p>
            </div>
            <div className="flex gap-3 px-8 pb-8">
              <button
                onClick={closeMoveToActionModal}
                className="flex-1 rounded-xl bg-gray-100 px-6 py-3 tracking-wide text-gray-700 transition-all duration-200 hover:bg-gray-200 dark:bg-[#3a3055] dark:text-gray-100 dark:hover:bg-[#4a4068]"
              >
                キャンセル
              </button>
              <button
                onClick={handleConfirmMoveToAction}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-3 tracking-wide text-white transition-all duration-200 hover:shadow-lg"
              >
                <ArrowRight className="h-4 w-4" />
                Actionに移動
              </button>
            </div>
          </ModalContainer>
        </ModalOverlay>
      )}
    </div>
  );
}

function HobbitHeader({ hobbit }: { hobbit: Hobbit }) {
  return (
    <div className="mb-8">
      <div className="mb-8 rounded-3xl border border-pink-200/50 bg-gradient-to-r from-pink-50 to-pink-100/50 p-8 shadow-md backdrop-blur-sm dark:border-pink-500/20 dark:from-pink-900/30 dark:to-pink-900/20">
        <div className="mb-3 flex items-start justify-between">
          <h2 className="text-pink-900 dark:text-pink-100">{hobbit.title}</h2>
          <div className="rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm tracking-wide text-pink-700 shadow-sm dark:border-pink-500/30 dark:bg-pink-900/50 dark:text-pink-300">
            Design
          </div>
        </div>
        {hobbit.description && (
          <p className="leading-relaxed tracking-wide text-pink-700 dark:text-pink-300">
            {hobbit.description}
          </p>
        )}
      </div>
    </div>
  );
}

function DesignHeader({ onAddDesign }: { onAddDesign: () => void }) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-0">
      <div>
        <h3 className="mb-1 text-gray-900 dark:text-gray-100">
          Design（タスク分解・設計）
        </h3>
        <p className="text-sm tracking-wide text-gray-600 md:text-base dark:text-gray-400">
          実行可能なタスクに分解・設計しましょう
        </p>
      </div>
      <button
        onClick={onAddDesign}
        className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-pink-400 px-4 py-2.5 whitespace-nowrap text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5"
      >
        <Plus className="h-4 w-4 md:h-5 md:w-5" />
        <span className="text-sm tracking-wide md:text-base">Designを追加</span>
      </button>
    </div>
  );
}

function DesignList({
  designs,
  onDeleteDesign,
}: {
  designs: Design[];
  onDeleteDesign: (design: Design) => void;
}) {
  if (designs.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-pink-300 bg-gradient-to-br from-pink-50 to-white py-32 text-center dark:border-pink-500/30 dark:from-pink-900/20 dark:to-[#252035]">
        <PenTool className="mx-auto mb-4 h-16 w-16 text-pink-400" />
        <p className="mb-2 tracking-wide text-gray-500 dark:text-gray-400">
          まだDesignがありません
        </p>
        <p className="text-sm tracking-wide text-gray-400 dark:text-gray-500">
          タスクを分解・設計して実行可能にしましょう
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {designs.map((design) => (
        <DesignCard
          key={design.id}
          design={design}
          onDelete={() => onDeleteDesign(design)}
        />
      ))}
    </div>
  );
}

function MoveToActionSection({
  onMoveToAction,
}: {
  onMoveToAction: () => void;
}) {
  return (
    <div className="mt-8 rounded-3xl border border-blue-200/50 bg-gradient-to-r from-blue-50 to-blue-100/50 p-6 shadow-md md:p-8 dark:border-blue-500/20 dark:from-blue-900/30 dark:to-blue-900/20">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-blue-600 md:h-6 md:w-6 dark:text-blue-400" />
            <h3 className="text-base text-blue-900 md:text-lg dark:text-blue-100">
              設計が完了しましたか？
            </h3>
          </div>
          <p className="text-sm tracking-wide text-blue-700 md:text-base dark:text-blue-300">
            Actionに移動して実行を開始しましょう
          </p>
        </div>
        <button
          onClick={onMoveToAction}
          className="flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-400 px-5 py-3 whitespace-nowrap text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:px-6 md:py-3.5"
        >
          <span className="text-sm tracking-wide md:text-base">
            Actionに移動
          </span>
          <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
        </button>
      </div>
    </div>
  );
}
