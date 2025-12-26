import { NovelLabelModal } from "@/features/app/novel";
import type { Design, Hobbit, Novel } from "@/types";
import {
  ActionHeader,
  ActionProgress,
  CompletionSection,
  DesignCard,
} from "./components";
import { useAction } from "./hooks/useAction";

interface ActionFeatureProps {
  hobbitId: string;
  hobbit: Hobbit;
  designs: Design[];
  onUpdateDesign: (id: string, updates: Partial<Design>) => void;
  onUpdateHobbit: (updates: Partial<Hobbit>) => void;
  onCreateNovel: (novel: Novel) => void;
}

export function ActionFeature({
  hobbitId,
  hobbit,
  designs,
  onUpdateDesign,
  onUpdateHobbit,
  onCreateNovel,
}: ActionFeatureProps) {
  const {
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
  } = useAction({
    hobbit,
    designs,
    onUpdateDesign,
    onUpdateHobbit,
    onCreateNovel,
  });

  if (!config) return null;

  return (
    <div className="mx-auto max-w-4xl p-8">
      <div className="mb-8">
        <ActionHeader hobbit={hobbit} config={config} />
        <ActionProgress
          config={config}
          completedCount={completedCount}
          totalCount={totalCount}
          progressPercent={progressPercent}
        />
      </div>

      <div className="space-y-6">
        {designs.map((design) => (
          <DesignCard
            key={design.id}
            design={design}
            onToggleItem={handleToggleItem}
          />
        ))}
      </div>

      {allCompleted && (
        <CompletionSection
          config={config}
          isReleased={hobbit.status === "released"}
          onComplete={handleComplete}
        />
      )}

      {isNovelModalOpen && selectedDesignId && (
        <NovelLabelModal
          designId={selectedDesignId}
          hobbitId={hobbitId}
          onCreateNovel={handleNovelComplete}
          onClose={handleNovelClose}
        />
      )}
    </div>
  );
}
