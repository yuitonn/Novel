import React, { useState } from 'react';
import { Plus, ArrowRight, CheckCircle, PenTool } from 'lucide-react';
import { DesignForm } from './DesignForm';
import { DesignCard } from './DesignCard';
import { DeleteConfirmModal } from '../../common/DeleteConfirmModal';
import { ConfirmModal } from '../../common/ConfirmModal';
import type { Hobbit, Design, Novel } from '../../../types';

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

  const handleCreate = (data: { title: string; description?: string; items: string[] }) => {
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
      alert('少なくとも1つのDesignを作成してください');
      return;
    }
    
    setIsMoveToActionModalOpen(true);
  };

  const handleConfirmMoveToAction = () => {
    onUpdateHobbit({ quadrant: 'action' });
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
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="mb-8">
        <div 
          className="bg-gradient-to-r from-pink-50 to-pink-100/50 backdrop-blur-sm border border-pink-200/50 rounded-3xl p-8 mb-8 shadow-md"
        >
          <div className="flex items-start justify-between mb-3">
            <h2 className="text-pink-900">{hobbit.title}</h2>
            <div 
              className="px-4 py-2 rounded-full text-sm tracking-wide shadow-sm bg-white/80 text-pink-700 border border-pink-200"
            >
              Design
            </div>
          </div>
          {hobbit.description && (
            <p className="text-pink-700 leading-relaxed tracking-wide">{hobbit.description}</p>
          )}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-0 mb-6">
          <div>
            <h3 className="text-gray-900 mb-1">Design（タスク分解・設計）</h3>
            <p className="text-sm md:text-base text-gray-600 tracking-wide">実行可能なタスクに分解・設計しましょう</p>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center justify-center gap-2 md:gap-2.5 px-4 md:px-6 py-2.5 md:py-3.5 bg-gradient-to-r from-pink-500 to-pink-400 text-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 whitespace-nowrap"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            <span className="tracking-wide text-sm md:text-base">Designを追加</span>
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
          <div className="text-center py-32 bg-gradient-to-br from-pink-50 to-white border-2 border-dashed border-pink-300 rounded-3xl">
            <PenTool className="w-16 h-16 text-pink-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-2 tracking-wide">まだDesignがありません</p>
            <p className="text-sm text-gray-400 tracking-wide">タスクを分解・設計して実行可能にしましょう</p>
          </div>
        )}
      </div>

      {designs.length > 0 && (
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-blue-100/50 border border-blue-200/50 rounded-3xl p-6 md:p-8 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                <h3 className="text-blue-900 text-base md:text-lg">設計が完了しましたか？</h3>
              </div>
              <p className="text-sm md:text-base text-blue-700 tracking-wide">
                Actionに移動して実行を開始しましょう
              </p>
            </div>
            <button
              onClick={handleMoveToAction}
              className="flex items-center justify-center gap-2.5 px-5 md:px-6 py-3 md:py-3.5 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              <span className="tracking-wide text-sm md:text-base">Actionに移動</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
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
