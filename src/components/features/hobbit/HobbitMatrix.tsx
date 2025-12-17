import React, { useState } from "react";
import { Plus } from "lucide-react";
import { QUADRANTS, QUADRANT_LAYOUT } from "../../../constants/quadrants";
import { QuadrantGrid } from "./QuadrantGrid";
import { HobbitForm } from "./HobbitForm";
import type { Hobbit, QuadrantType } from "../../../types";

interface HobbitMatrixProps {
  projectId: string;
  hobbits: Hobbit[];
  onSelectHobbit: (hobbitId: string) => void;
  onCreateHobbit: (hobbit: Hobbit) => void;
  onUpdateHobbit: (id: string, updates: Partial<Hobbit>) => void;
  onDeleteHobbit: (id: string) => void;
}

export function HobbitMatrix({
  projectId,
  hobbits,
  onSelectHobbit,
  onCreateHobbit,
  onUpdateHobbit,
  onDeleteHobbit,
}: HobbitMatrixProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedQuadrant, setSelectedQuadrant] =
    useState<QuadrantType>("design");

  const handleCreate = (data: {
    title: string;
    description?: string;
    quadrant: QuadrantType;
  }) => {
    const newHobbit: Hobbit = {
      id: Date.now().toString(),
      projectId,
      title: data.title,
      description: data.description,
      quadrant: data.quadrant,
      hasDesign: false,
      isLeft: false,
      status: "active",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onCreateHobbit(newHobbit);
    setIsFormOpen(false);
  };

  const handleOpenForm = (quadrant: QuadrantType) => {
    setSelectedQuadrant(quadrant);
    setIsFormOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 text-center">
        <h2 className="mb-2 text-gray-900">Hobbit マトリクス</h2>
        <p className="text-gray-600">やるべきことを4象限で整理しましょう</p>
      </div>

      {/* Matrix Grid */}
      <div className="relative">
        {/* Axis Labels */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-orange-500">
          important
        </div>
        <div className="absolute -right-12 top-1/2 -translate-y-1/2 text-yellow-500 [writing-mode:vertical-lr]">
          do quickly
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4">
          {QUADRANT_LAYOUT.map(({ quadrant }) => {
            const quadrantHobbits = hobbits.filter(
              (h) => h.quadrant === quadrant.id
            );

            return (
              <QuadrantGrid
                key={quadrant.id}
                quadrant={quadrant}
                hobbits={quadrantHobbits}
                onSelectHobbit={onSelectHobbit}
                onAddHobbit={() => handleOpenForm(quadrant.id)}
                onUpdateHobbit={onUpdateHobbit}
                onDeleteHobbit={onDeleteHobbit}
              />
            );
          })}
        </div>
      </div>

      {isFormOpen && (
        <HobbitForm
          initialQuadrant={selectedQuadrant}
          onSubmit={handleCreate}
          onCancel={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
}
