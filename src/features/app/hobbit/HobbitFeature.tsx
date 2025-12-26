import { ActionView } from "@/features/app/action";
import { DesignView, useDesigns } from "@/features/app/design";
import { useNovels } from "@/features/app/novel";
import type { Hobbit, Novel, QuadrantType } from "@/types";
import { ArrowRight, ArrowUp } from "lucide-react";
import React, { useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { HobbitCheckView, HobbitDot, HobbitForm } from "./components";
import { useHobbits } from "./hooks/useHobbits";

const QUADRANTS = {
  design: {
    id: "design" as QuadrantType,
    label: "Design",
    bgColor: "#FCE4EC",
    borderColor: "#F8BBD0",
    textColor: "#C2185B",
  },
  action: {
    id: "action" as QuadrantType,
    label: "Action",
    bgColor: "#E3F2FD",
    borderColor: "#90CAF9",
    textColor: "#1976D2",
  },
  hold_delete: {
    id: "hold_delete" as QuadrantType,
    label: "Hold or delete",
    bgColor: "#F3E5F5",
    borderColor: "#CE93D8",
    textColor: "#7B1FA2",
  },
  leave_action: {
    id: "leave_action" as QuadrantType,
    label: "Leave or Action",
    bgColor: "#FFF9C4",
    borderColor: "#FFF59D",
    textColor: "#F57C00",
  },
};

/**
 * HobbitFeature - Hobbit機能のメインコンポーネント
 * 一覧表示と詳細表示を内部で切り替え
 */
export function HobbitFeature() {
  const { projectId, hobbitId } = useParams();
  const navigate = useNavigate();

  // Hooks
  const { hobbits, createHobbit, updateHobbit, deleteHobbit, getHobbitById } =
    useHobbits(projectId);
  const { designs, createDesign, updateDesign, deleteDesign } =
    useDesigns(hobbitId);
  const { createNovel } = useNovels(projectId);

  // projectIdがない場合はリダイレクト
  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  const handleSelectHobbit = (id: string) => {
    navigate(`/projects/${projectId}/hobbits/${id}`);
  };

  const handleCreateNovel = (novel: Novel) => {
    createNovel(novel);
    navigate(`/projects/${projectId}/novels`);
  };

  // Hobbit詳細表示
  if (hobbitId) {
    const selectedHobbit = getHobbitById(hobbitId);

    if (!selectedHobbit) {
      return <Navigate to={`/projects/${projectId}/hobbits`} replace />;
    }

    // quadrantに応じて適切なビューを表示
    if (selectedHobbit.quadrant === "design") {
      return (
        <DesignView
          hobbitId={hobbitId}
          hobbit={selectedHobbit}
          designs={designs}
          onCreateDesign={createDesign}
          onUpdateDesign={updateDesign}
          onDeleteDesign={deleteDesign}
          onUpdateHobbit={(updates) => updateHobbit(hobbitId, updates)}
          onCreateNovel={handleCreateNovel}
        />
      );
    }

    if (
      selectedHobbit.quadrant === "hold_delete" ||
      selectedHobbit.quadrant === "leave_action"
    ) {
      return (
        <HobbitCheckView
          hobbitId={hobbitId}
          hobbit={selectedHobbit}
          onUpdateHobbit={(updates) => updateHobbit(hobbitId, updates)}
          onCreateNovel={handleCreateNovel}
        />
      );
    }

    // action quadrant
    return (
      <ActionView
        hobbitId={hobbitId}
        hobbit={selectedHobbit}
        designs={designs}
        onUpdateDesign={updateDesign}
        onUpdateHobbit={(updates) => updateHobbit(hobbitId, updates)}
        onCreateNovel={handleCreateNovel}
      />
    );
  }

  // Hobbit一覧（Canvas）
  return (
    <HobbitCanvasView
      projectId={projectId}
      hobbits={hobbits}
      onSelectHobbit={handleSelectHobbit}
      onCreateHobbit={createHobbit}
      onUpdateHobbit={updateHobbit}
      onDeleteHobbit={deleteHobbit}
      onCreateNovel={handleCreateNovel}
    />
  );
}

// 内部コンポーネント: Canvas表示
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

function HobbitCanvasView({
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

    let quadrant: QuadrantType = "design";
    if (x < 50 && y < 50) quadrant = "design";
    else if (x >= 50 && y < 50) quadrant = "action";
    else if (x < 50 && y >= 50) quadrant = "hold_delete";
    else quadrant = "leave_action";

    setSelectedQuadrant(quadrant);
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

    const quadrant = hobbit.quadrant;
    let baseX = 0,
      baseY = 0;

    if (quadrant === "design") {
      baseX = 25;
      baseY = 25;
    } else if (quadrant === "action") {
      baseX = 75;
      baseY = 25;
    } else if (quadrant === "hold_delete") {
      baseX = 25;
      baseY = 75;
    } else {
      baseX = 75;
      baseY = 75;
    }

    const offset =
      (index -
        Math.floor(hobbits.filter((h) => h.quadrant === quadrant).length / 2)) *
      8;
    return { x: baseX + offset, y: baseY + (index % 2 === 0 ? 5 : -5) };
  };

  return (
    <div className="p-4 md:p-14 md:pl-20">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-visible" style={{ zIndex: 1 }}>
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

          {/* Canvas */}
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
              {/* Design */}
              <div
                className="quadrant-bg relative border-b border-r p-3 md:p-10"
                style={{
                  backgroundColor: QUADRANTS.design.bgColor,
                  borderColor: "#e5e7eb",
                  borderStyle: "dashed",
                }}
              >
                <div
                  className="inline-block select-none rounded-full bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-sm md:px-6 md:py-3"
                  style={{
                    borderColor: QUADRANTS.design.borderColor,
                    color: QUADRANTS.design.textColor,
                    transform: "rotate(-1deg)",
                  }}
                >
                  <span className="text-xs tracking-wide md:text-base">
                    Design
                  </span>
                </div>
              </div>

              {/* Action */}
              <div
                className="quadrant-bg relative border-b p-3 md:p-10"
                style={{
                  backgroundColor: QUADRANTS.action.bgColor,
                  borderColor: "#e5e7eb",
                  borderStyle: "dashed",
                }}
              >
                <div
                  className="inline-block select-none rounded-full bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-sm md:px-6 md:py-3"
                  style={{
                    borderColor: QUADRANTS.action.borderColor,
                    color: QUADRANTS.action.textColor,
                    transform: "rotate(1deg)",
                  }}
                >
                  <span className="text-xs tracking-wide md:text-base">
                    Action
                  </span>
                </div>
              </div>

              {/* Hold or delete */}
              <div
                className="quadrant-bg relative border-r p-3 md:p-10"
                style={{
                  backgroundColor: QUADRANTS.hold_delete.bgColor,
                  borderColor: "#e5e7eb",
                  borderStyle: "dashed",
                }}
              >
                <div
                  className="inline-block select-none rounded-full bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-sm md:px-6 md:py-3"
                  style={{
                    borderColor: QUADRANTS.hold_delete.borderColor,
                    color: QUADRANTS.hold_delete.textColor,
                    transform: "rotate(1deg)",
                  }}
                >
                  <span className="whitespace-nowrap text-xs tracking-wide md:text-base">
                    Hold
                  </span>
                </div>
              </div>

              {/* Leave or Action */}
              <div
                className="quadrant-bg relative p-3 md:p-10"
                style={{
                  backgroundColor: QUADRANTS.leave_action.bgColor,
                  borderColor: "#e5e7eb",
                  borderStyle: "dashed",
                }}
              >
                <div
                  className="inline-block select-none rounded-full bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-sm md:px-6 md:py-3"
                  style={{
                    borderColor: QUADRANTS.leave_action.borderColor,
                    color: QUADRANTS.leave_action.textColor,
                    transform: "rotate(-1deg)",
                  }}
                >
                  <span className="whitespace-nowrap text-xs tracking-wide md:text-base">
                    Leave
                  </span>
                </div>
              </div>

              {/* Hobbit Dots */}
              {hobbits
                .filter((h) => h.status === "active" || h.status === "released")
                .map((hobbit, index) => {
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

// 後方互換性のためのエイリアス
export { HobbitFeature as HobbitCanvas };
