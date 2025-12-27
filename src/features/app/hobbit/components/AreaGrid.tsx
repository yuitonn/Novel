import { HOBBIT_AREAS } from "@/domain";
import type { Hobbit, HobbitAreaType } from "@/types";
import { Plus } from "lucide-react";
import { HobbitCard } from "./HobbitCard";

interface AreaGridProps {
  areaId: HobbitAreaType;
  hobbits: Hobbit[];
  onSelectHobbit: (hobbitId: string) => void;
  onAddHobbit: () => void;
  onUpdateHobbit: (id: string, updates: Partial<Hobbit>) => void;
  onDeleteHobbit: (id: string) => void;
}

/**
 * AreaGrid - エリア別のHobbitグリッド表示コンポーネント
 */
export function AreaGrid({
  areaId,
  hobbits,
  onSelectHobbit,
  onAddHobbit,
  onUpdateHobbit,
  onDeleteHobbit,
}: AreaGridProps) {
  const area = HOBBIT_AREAS[areaId];

  return (
    <div
      className="min-h-[400px] rounded-lg border-2 p-6"
      style={{
        backgroundColor: area.colors.bg,
        borderColor: area.colors.border,
      }}
    >
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 style={{ color: area.colors.text }}>{area.label}</h3>
          <button
            onClick={onAddHobbit}
            className="rounded p-1 transition-colors hover:bg-white/50"
          >
            <Plus className="h-5 w-5" style={{ color: area.colors.text }} />
          </button>
        </div>
        <p className="text-sm text-gray-600">{area.description}</p>
      </div>

      <div className="space-y-3">
        {hobbits.map((hobbit) => (
          <HobbitCard
            key={hobbit.id}
            hobbit={hobbit}
            quadrant={area}
            onSelect={() => onSelectHobbit(hobbit.id)}
            onUpdate={(updates) => onUpdateHobbit(hobbit.id, updates)}
            onDelete={() => onDeleteHobbit(hobbit.id)}
          />
        ))}

        {hobbits.length === 0 && (
          <div className="py-8 text-center text-gray-400">
            <p className="text-sm">まだHobbitがありません</p>
            <p className="mt-1 text-xs">+ ボタンで追加しましょう</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** @deprecated Use AreaGrid instead */
export const QuadrantGrid = AreaGrid;
