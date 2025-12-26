import type { Hobbit, Novel, QuadrantType } from "@/types";
import { ArrowRight, ArrowUp } from "lucide-react";
import React, { useRef, useState } from "react";
import {
  getDefaultPosition,
  getQuadrantFromPosition,
  QUADRANTS,
} from "../domain";
import { HobbitDot } from "./HobbitDot";
import { HobbitForm } from "./HobbitForm";

interface HobbitCanvasViewProps {
  projectId: string;
  hobbits: Hobbit[];
  onSelectHobbit: (hobbitId: string) => void;
  onCreateHobbit: (
    hobbit: Hobbit,
    designData?: Array<{ title: string; items: string[] }>
  ) => void;
  onUpdateHobbit: (id: string, updates: Partial<Hobbit>) => void;
  onDeleteHobbit: (id: string) => void;
  onCreateNovel: (novel: Novel) => void;
}

export function HobbitCanvasView({
  projectId,
  hobbits,
  onSelectHobbit,
  onCreateHobbit,
  onUpdateHobbit,
  onDeleteHobbit,
  onCreateNovel,
}: HobbitCanvasViewProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedQuadrant, setSelectedQuadrant] =
    useState<QuadrantType>("design");
  const [clickPosition, setClickPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [isDraggingHobbit, setIsDraggingHobbit] = useState(false);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDraggingHobbit) return;

    const target = e.target as HTMLElement;
    if (
      target.closest(".hobbit-dot") ||
      target.closest(".hobbit-tooltip") ||
      target.closest("button")
    ) {
      return;
    }

    const rect = canvasRef.current!.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setSelectedQuadrant(getQuadrantFromPosition(x, y));
    setClickPosition({ x, y });
    setShowForm(true);
  };

  const handleDragEnd = () => {
    setIsDraggingHobbit(true);
    setTimeout(() => setIsDraggingHobbit(false), 150);
  };

  const handleCreateHobbit = (data: {
    title: string;
    description?: string;
    quadrant: QuadrantType;
    designs?: Array<{ title: string; items: string[] }>;
  }) => {
    const newHobbit: Hobbit = {
      id: Date.now().toString(),
      projectId,
      title: data.title,
      description: data.description,
      quadrant: data.quadrant,
      position: clickPosition || undefined,
      hasDesign: data.quadrant === "action",
      isLeft: false,
      status: "active",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onCreateHobbit(newHobbit, data.designs);
    setShowForm(false);
    setClickPosition(null);
  };

  const getPositionForHobbit = (hobbit: Hobbit, index: number) => {
    if (hobbit.position) return hobbit.position;

    const totalInQuadrant = hobbits.filter(
      (h) => h.quadrant === hobbit.quadrant
    ).length;
    return getDefaultPosition(hobbit.quadrant, index, totalInQuadrant);
  };

  const activeHobbits = hobbits.filter(
    (h) => h.status === "active" || h.status === "released"
  );

  return (
    <div className="p-4 md:p-14 md:pl-20">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-visible" style={{ zIndex: 1 }}>
          <AxisLabels />

          <div
            className="rounded-2xl border border-white/60 bg-white/90 shadow-xl backdrop-blur-sm md:rounded-3xl"
            style={{ minHeight: "500px", overflow: "visible" }}
          >
            <div
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="relative grid h-[500px] w-full cursor-crosshair grid-cols-2 grid-rows-2 md:h-[700px]"
              style={{ overflow: "visible" }}
            >
              <QuadrantCell quadrant="design" position="border-b border-r" />
              <QuadrantCell quadrant="action" position="border-b" />
              <QuadrantCell quadrant="hold_delete" position="border-r" />
              <QuadrantCell quadrant="leave_action" position="" />

              {activeHobbits.map((hobbit, index) => {
                const pos = getPositionForHobbit(hobbit, index);
                return (
                  <HobbitDot
                    key={hobbit.id}
                    hobbit={hobbit}
                    position={{ x: pos.x, y: pos.y }}
                    onSelect={() => {
                      if (
                        hobbit.quadrant !== "hold_delete" &&
                        hobbit.quadrant !== "leave_action"
                      ) {
                        onSelectHobbit(hobbit.id);
                      }
                    }}
                    onUpdate={(updates) => onUpdateHobbit(hobbit.id, updates)}
                    onDelete={() => onDeleteHobbit(hobbit.id)}
                    onCreateNovel={onCreateNovel}
                    onDragEnd={handleDragEnd}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {showForm && (
        <HobbitForm
          initialQuadrant={selectedQuadrant}
          onSubmit={handleCreateHobbit}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

function AxisLabels() {
  return (
    <>
      {/* Vertical Axis */}
      <div className="absolute -left-16 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
        <ArrowUp className="h-6 w-6 text-orange-500" />
        <div
          className="rounded-full border border-orange-200/50 bg-gradient-to-r from-orange-100 to-orange-50 px-4 py-2 text-orange-600 shadow-md [writing-mode:vertical-rl]"
          style={{ transform: "rotate(180deg)" }}
        >
          <span className="text-sm tracking-wide">important</span>
        </div>
      </div>

      {/* Horizontal Axis */}
      <div className="absolute -top-16 left-1/2 hidden -translate-x-1/2 items-center gap-3 md:flex">
        <div className="rounded-full border border-orange-200/50 bg-gradient-to-r from-orange-100 to-orange-50 px-4 py-2 text-orange-600 shadow-md">
          <span className="text-sm tracking-wide">do quickly</span>
        </div>
        <ArrowRight className="h-6 w-6 text-orange-500" />
      </div>

      {/* Mobile Axes Labels */}
      <div className="mb-4 flex items-center justify-between px-2 md:hidden">
        <div className="flex items-center gap-2">
          <ArrowUp className="h-4 w-4 text-orange-500" />
          <span className="text-xs text-orange-600">重要度</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-orange-600">緊急度</span>
          <ArrowRight className="h-4 w-4 text-orange-500" />
        </div>
      </div>
    </>
  );
}

function QuadrantCell({
  quadrant,
  position,
}: {
  quadrant: QuadrantType;
  position: string;
}) {
  const config = QUADRANTS[quadrant];
  const rotation =
    quadrant === "design" || quadrant === "leave_action"
      ? "rotate(-1deg)"
      : "rotate(1deg)";
  const displayLabel =
    quadrant === "hold_delete"
      ? "Hold"
      : quadrant === "leave_action"
        ? "Leave"
        : config.label;

  return (
    <div
      className={`quadrant-bg relative p-3 md:p-10 ${position}`}
      style={{
        backgroundColor: config.bgColor,
        borderColor: "#e5e7eb",
        borderStyle: "dashed",
      }}
    >
      <div
        className="inline-block select-none rounded-full bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-sm md:px-6 md:py-3"
        style={{
          borderColor: config.borderColor,
          color: config.textColor,
          transform: rotation,
        }}
      >
        <span className="whitespace-nowrap text-xs tracking-wide md:text-base">
          {displayLabel}
        </span>
      </div>
    </div>
  );
}
