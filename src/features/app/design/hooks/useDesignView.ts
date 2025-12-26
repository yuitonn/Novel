import type { Design, Hobbit } from "@/types";
import { useState } from "react";

interface UseDesignViewProps {
  hobbitId: string;
  designs: Design[];
  onCreateDesign: (design: Design) => void;
  onDeleteDesign: (id: string) => void;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
}

export function useDesignView({
  hobbitId,
  designs,
  onCreateDesign,
  onDeleteDesign,
  onUpdateHobbit,
}: UseDesignViewProps) {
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
    setDesignToDelete(null);
  };

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);
  const closeDeleteModal = () => setIsDeleteModalOpen(false);
  const closeMoveToActionModal = () => setIsMoveToActionModalOpen(false);

  return {
    // State
    isFormOpen,
    isDeleteModalOpen,
    isMoveToActionModalOpen,
    designToDelete,

    // Actions
    handleCreate,
    handleMoveToAction,
    handleConfirmMoveToAction,
    handleDeleteDesign,
    handleConfirmDelete,
    openForm,
    closeForm,
    closeDeleteModal,
    closeMoveToActionModal,
  };
}
