import type { Hobbit, HobbitCheckItem, Novel } from "@/types";
import { useState } from "react";

interface UseCheckListProps {
  hobbit: Hobbit;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
  onCreateNovel: (novel: Novel) => void;
}

interface UseCheckListReturn {
  // State
  checkItems: HobbitCheckItem[];
  completedCount: number;
  totalCount: number;
  allCompleted: boolean;
  newItemTitle: string;
  isNovelModalOpen: boolean;
  isActionSelectModalOpen: boolean;

  // Actions
  setNewItemTitle: (title: string) => void;
  handleToggleItem: (itemId: string) => void;
  handleAddItem: () => void;
  handleDeleteItem: (itemId: string) => void;
  handleComplete: () => void;
  handleActionSelect: (action: "release" | "delete") => void;
  handleNovelComplete: (novel: Novel) => void;
  closeNovelModal: () => void;
  closeActionSelectModal: () => void;
}

/**
 * useCheckList - チェックリスト操作と完了ロジックを管理
 */
export function useCheckList({
  hobbit,
  onUpdateHobbit,
  onCreateNovel,
}: UseCheckListProps): UseCheckListReturn {
  const [isNovelModalOpen, setIsNovelModalOpen] = useState(false);
  const [isActionSelectModalOpen, setIsActionSelectModalOpen] = useState(false);
  const [newItemTitle, setNewItemTitle] = useState("");

  const checkItems = hobbit.checkItems || [];
  const completedCount = checkItems.filter((item) => item.completed).length;
  const totalCount = checkItems.length;
  const allCompleted = totalCount > 0 && completedCount === totalCount;

  const handleToggleItem = (itemId: string) => {
    const updatedItems = checkItems.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    onUpdateHobbit({ checkItems: updatedItems });
  };

  const handleAddItem = () => {
    if (!newItemTitle.trim()) return;

    const newItem: HobbitCheckItem = {
      id: crypto.randomUUID(),
      title: newItemTitle.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    onUpdateHobbit({ checkItems: [...checkItems, newItem] });
    setNewItemTitle("");
  };

  const handleDeleteItem = (itemId: string) => {
    onUpdateHobbit({
      checkItems: checkItems.filter((item) => item.id !== itemId),
    });
  };

  const handleComplete = () => {
    if (!allCompleted && totalCount > 0) {
      alert("全てのタスクを完了してください");
      return;
    }

    if (hobbit.area === "leave_action") {
      if (hobbit.status === "active") {
        setIsActionSelectModalOpen(true);
      } else if (hobbit.status === "released") {
        setIsNovelModalOpen(true);
      }
    } else {
      onUpdateHobbit({ status: "completed" });
    }
  };

  const handleActionSelect = (action: "release" | "delete") => {
    setIsActionSelectModalOpen(false);
    if (action === "release") {
      onUpdateHobbit({ status: "released" });
    } else {
      onUpdateHobbit({ status: "completed" });
    }
  };

  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdateHobbit({ status: "completed" });
  };

  const closeNovelModal = () => {
    onUpdateHobbit({ status: "completed" });
    setIsNovelModalOpen(false);
  };

  const closeActionSelectModal = () => {
    setIsActionSelectModalOpen(false);
  };

  return {
    checkItems,
    completedCount,
    totalCount,
    allCompleted,
    newItemTitle,
    isNovelModalOpen,
    isActionSelectModalOpen,
    setNewItemTitle,
    handleToggleItem,
    handleAddItem,
    handleDeleteItem,
    handleComplete,
    handleActionSelect,
    handleNovelComplete,
    closeNovelModal,
    closeActionSelectModal,
  };
}
