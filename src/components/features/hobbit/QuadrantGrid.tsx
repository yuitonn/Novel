import React from 'react';
import { Plus } from 'lucide-react';
import { HobbitCard } from './HobbitCard';
import type { Hobbit } from '../../../types';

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
      className={`${quadrant.color} border-2 ${quadrant.borderColor} rounded-lg p-6 min-h-[400px]`}
    >
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className={`${quadrant.textColor}`}>{quadrant.label}</h3>
          <button
            onClick={onAddHobbit}
            className={`p-1 rounded ${quadrant.hoverColor} transition-colors`}
          >
            <Plus className={`w-5 h-5 ${quadrant.textColor}`} />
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
          <div className="text-center py-8 text-gray-400">
            <p className="text-sm">まだHobbitがありません</p>
            <p className="text-xs mt-1">+ ボタンで追加しましょう</p>
          </div>
        )}
      </div>
    </div>
  );
}
