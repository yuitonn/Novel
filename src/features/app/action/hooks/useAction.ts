import type { Design, Hobbit, Novel } from "@/types";
import { useState } from "react";
import { getQuadrantConfig } from "../domain";

interface UseActionProps {
  hobbit: Hobbit;
  designs: Design[];
  onUpdateDesign: (id: string, updates: Partial<Design>) => void;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
  onCreateNovel: (novel: Novel) => void;
}

export function useAction({
  hobbit,
  designs,
  onUpdateDesign,
  onUpdateHobbit,
  onCreateNovel,
}: UseActionProps) {
  const [isNovelModalOpen, setIsNovelModalOpen] = useState(false);
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);

  const config = getQuadrantConfig(hobbit.quadrant, hobbit.status);

  const completedCount = designs.reduce(
    (sum, d) => sum + d.items.filter((item) => item.completed).length,
    0
  );
  const totalCount = designs.reduce((sum, d) => sum + d.items.length, 0);
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const allCompleted = designs.every(
    (d) => d.items.length > 0 && d.items.every((item) => item.completed)
  );

  const handleToggleItem = (designId: string, itemId: string) => {
    const design = designs.find((d) => d.id === designId);
    if (!design) return;

    const updatedItems = design.items.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );

    onUpdateDesign(designId, { items: updatedItems });
  };

  const handleComplete = () => {
    if (!allCompleted) {
      alert("全てのタスクを完了してください");
      return;
    }

    if (hobbit.quadrant === "leave_action") {
      if (hobbit.status === "active") {
        onUpdateHobbit({ status: "released" });
        alert("リリース完了しました！次は完全完了を目指しましょう。");
      } else if (hobbit.status === "released") {
        if (designs.length > 0) {
          setSelectedDesignId(designs[0].id);
          setIsNovelModalOpen(true);
        }
      }
    } else {
      if (config?.showNovel && designs.length > 0) {
        setSelectedDesignId(designs[0].id);
        setIsNovelModalOpen(true);
      } else {
        onUpdateHobbit({ status: "completed" });
      }
    }
  };

  const handleNovelComplete = (novel: Novel) => {
    onCreateNovel(novel);
    onUpdateHobbit({ status: "completed" });
  };

  const handleNovelClose = () => {
    onUpdateHobbit({ status: "completed" });
    setIsNovelModalOpen(false);
    setSelectedDesignId(null);
  };

  return {
    config,
    isNovelModalOpen,
    selectedDesignId,
    completedCount,
    totalCount,
    progressPercent,
    allCompleted,
    handleToggleItem,
    handleComplete,
    handleNovelComplete,
    handleNovelClose,
  };
}
