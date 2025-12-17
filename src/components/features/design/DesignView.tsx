import React, { useState } from "react";
import { Plus, ArrowRight, CheckCircle, PenTool } from "lucide-react";
import { DesignForm } from "./DesignForm";
import { DesignCard } from "./DesignCard";
import { DeleteConfirmModal } from "../../common/DeleteConfirmModal";
import { ConfirmModal } from "../../common/ConfirmModal";
import type { Hobbit, Design, Novel } from "../../../types";

interface DesignViewProps {
  hobbitId: string;
  hobbit: Hobbit;
  designs: Design[];
  onCreateDesign: (design: Design) => void;
  onUpdateDesign: (id: string, updates: Partial<Design>) => void;
  onDeleteDesign: (id: string) => void;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
  onCreateNovel: (novel: Novel) => void;
}

export function DesignView({
  hobbitId,
  hobbit,
  designs,
  onCreateDesign,
  onUpdateDesign,
  onDeleteDesign,
  onUpdateHobbit,
  onCreateNovel,
}: DesignViewProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isMoveToActionModalOpen, setIsMoveToActionModalOpen] = useState(false);
  const [designToDelete, setDesignToDelete] = useState<Design | null>(null);

  const handleCreate = (data: {
    title: string;
    description?: string;
    items: string[];
  }) => {
    const newDesign: Design = {
      id: Date.now().toString(),
      hobbitId,
      title: data.title,
      description: data.description,
      items: data.items.map((title, index) => ({
        id: `${Date.now()}-${index}`,
        title,
        order: index,
        completed: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      })),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onCreateDesign(newDesign);
    setIsFormOpen(false);
  };

  // Designを完了してActionに移動
  const handleMoveToAction = () => {
    if (designs.length === 0) {
      alert("少なくとも1つのDesignを作成してください");
      return;
    }

    setIsMoveToActionModalOpen(true);
  };

  const handleConfirmMoveToAction = () => {
    onUpdateHobbit({ quadrant: "action" });
    setIsMoveToActionModalOpen(false);
  };

  const handleDeleteDesign = (design: Design) => {
    setDesignToDelete(design);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (designToDelete) {
      onDeleteDesign(designToDelete.id);
    }
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="mx-auto max-w-4xl p-4 md:p-8">
      <div className="mb-8">
        <div className="mb-8 rounded-3xl border border-pink-200/50 bg-gradient-to-r from-pink-50 to-pink-100/50 p-8 shadow-md backdrop-blur-sm">
          <div className="mb-3 flex items-start justify-between">
            <h2 className="text-pink-900">{hobbit.title}</h2>
            <div className="rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm tracking-wide text-pink-700 shadow-sm">
              Design
            </div>
          </div>
          {hobbit.description && (
            <p className="leading-relaxed tracking-wide text-pink-700">
              {hobbit.description}
            </p>
          )}
        </div>

        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-0">
          <div>
            <h3 className="mb-1 text-gray-900">Design（タスク分解・設計）</h3>
            <p className="text-sm tracking-wide text-gray-600 md:text-base">
              実行可能なタスクに分解・設計しましょう
            </p>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-pink-500 to-pink-400 px-4 py-2.5 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:gap-2.5 md:rounded-2xl md:px-6 md:py-3.5"
          >
            <Plus className="h-4 w-4 md:h-5 md:w-5" />
            <span className="text-sm tracking-wide md:text-base">
              Designを追加
            </span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {designs.map((design) => (
          <DesignCard
            key={design.id}
            design={design}
            onDelete={() => handleDeleteDesign(design)}
          />
        ))}

        {designs.length === 0 && (
          <div className="rounded-3xl border-2 border-dashed border-pink-300 bg-gradient-to-br from-pink-50 to-white py-32 text-center">
            <PenTool className="mx-auto mb-4 h-16 w-16 text-pink-400" />
            <p className="mb-2 tracking-wide text-gray-500">
              まだDesignがありません
            </p>
            <p className="text-sm tracking-wide text-gray-400">
              タスクを分解・設計して実行可能にしましょう
            </p>
          </div>
        )}
      </div>

      {designs.length > 0 && (
        <div className="mt-8 rounded-3xl border border-blue-200/50 bg-gradient-to-r from-blue-50 to-blue-100/50 p-6 shadow-md md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 md:h-6 md:w-6" />
                <h3 className="text-base text-blue-900 md:text-lg">
                  設計が完了しましたか？
                </h3>
              </div>
              <p className="text-sm tracking-wide text-blue-700 md:text-base">
                Actionに移動して実行を開始しましょう
              </p>
            </div>
            <button
              onClick={handleMoveToAction}
              className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-gradient-to-r from-blue-500 to-blue-400 px-5 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:px-6 md:py-3.5"
            >
              <span className="text-sm tracking-wide md:text-base">
                Actionに移動
              </span>
              <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
            </button>
          </div>
        </div>
      )}

      {isFormOpen && (
        <DesignForm
          onSubmit={handleCreate}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      {isDeleteModalOpen && designToDelete && (
        <DeleteConfirmModal
          title={designToDelete.title}
          onConfirm={handleConfirmDelete}
          onCancel={() => setIsDeleteModalOpen(false)}
        />
      )}

      {isMoveToActionModalOpen && (
        <ConfirmModal
          title="Actionに移動"
          message="設計を完了してActionに移動しますか？"
          icon={ArrowRight}
          iconColor="text-blue-600"
          iconBgColor="from-blue-100 to-blue-50"
          confirmText="Actionに移動"
          confirmButtonClass="bg-gradient-to-r from-blue-500 to-blue-400"
          onConfirm={handleConfirmMoveToAction}
          onCancel={() => setIsMoveToActionModalOpen(false)}
        />
      )}
    </div>
  );
}
