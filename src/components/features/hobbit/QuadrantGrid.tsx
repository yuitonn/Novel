import React from "react";
import { Plus } from "lucide-react";
import { HobbitCard } from "./HobbitCard";
import type { Hobbit } from "../../../types";

interface QuadrantGridProps {
  quadrant: {
    id: string;
    label: string;
    description: string;
    color: string;
    hoverColor: string;
    textColor: string;
    borderColor: string;
    badge: string | null;
    badgeColor: string;
  };
  hobbits: Hobbit[];
  onSelectHobbit: (hobbitId: string) => void;
  onAddHobbit: () => void;
  onUpdateHobbit: (id: string, updates: Partial<Hobbit>) => void;
  onDeleteHobbit: (id: string) => void;
}

export function QuadrantGrid({
  quadrant,
  hobbits,
  onSelectHobbit,
  onAddHobbit,
  onUpdateHobbit,
  onDeleteHobbit,
}: QuadrantGridProps) {
  return (
    <div
      className={`${quadrant.color} border-2 ${quadrant.borderColor} min-h-[400px] rounded-lg p-6`}
    >
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className={`${quadrant.textColor}`}>{quadrant.label}</h3>
          <button
            onClick={onAddHobbit}
            className={`rounded p-1 ${quadrant.hoverColor} transition-colors`}
          >
            <Plus className={`h-5 w-5 ${quadrant.textColor}`} />
          </button>
        </div>
        <p className="text-sm text-gray-600">{quadrant.description}</p>
      </div>

      <div className="space-y-3">
        {hobbits.map((hobbit) => (
          <HobbitCard
            key={hobbit.id}
            hobbit={hobbit}
            quadrant={quadrant}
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
