import { HOBBIT_AREA_LAYOUT } from "@/domain";
import type { Hobbit, HobbitAreaType } from "@/types";
import { useState } from "react";
import { HobbitForm } from "./HobbitForm";
import { QuadrantGrid } from "./QuadrantGrid";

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
  const [selectedArea, setSelectedArea] = useState<HobbitAreaType>("design");

  const handleCreate = (data: {
    title: string;
    description?: string;
    area: HobbitAreaType;
  }) => {
    const newHobbit: Hobbit = {
      id: crypto.randomUUID(),
      projectId,
      title: data.title,
      description: data.description,
      area: data.area,
      hasDesign: false,
      isLeft: false,
      status: "active",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onCreateHobbit(newHobbit);
    setIsFormOpen(false);
  };

  const handleOpenForm = (area: HobbitAreaType) => {
    setSelectedArea(area);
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
          {HOBBIT_AREA_LAYOUT.map(({ id }) => {
            const areaHobbits = hobbits.filter((h) => h.area === id);

            return (
              <QuadrantGrid
                key={id}
                areaId={id}
                hobbits={areaHobbits}
                onSelectHobbit={onSelectHobbit}
                onAddHobbit={() => handleOpenForm(id)}
                onUpdateHobbit={onUpdateHobbit}
                onDeleteHobbit={onDeleteHobbit}
              />
            );
          })}
        </div>
      </div>

      {isFormOpen && (
        <HobbitForm
          initialArea={selectedArea}
          onSubmit={handleCreate}
          onCancel={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
}
