import { HOBBIT_AREAS } from "@/domain";
import type { Hobbit, HobbitAreaType, Novel } from "@/types";
import { ArrowRight, ArrowUp } from "lucide-react";
import { useCallback, useMemo } from "react";
import { Marker, MatrixCanvas, type AreaConfig } from "react-matrix-canvas";
import { getHobbitDotColor } from "../../domain";
import { useHobbitForm } from "../../hooks/useHobbitForm";
import { useHobbitModals } from "../../hooks/useHobbitModals";
import { HobbitForm } from "../HobbitForm";
import { HobbitModals } from "../HobbitModals";
import { HobbitTooltip } from "./HobbitTooltip";

const HOBBIT_AREA_CONFIGS: AreaConfig[] = [
  {
    id: "design",
    label: "Design",
    backgroundColor: HOBBIT_AREAS.design.colors.bg,
    labelColor: HOBBIT_AREAS.design.colors.text,
    position: { row: 0, col: 0 },
  },
  {
    id: "action",
    label: "Action",
    backgroundColor: HOBBIT_AREAS.action.colors.bg,
    labelColor: HOBBIT_AREAS.action.colors.text,
    position: { row: 0, col: 1 },
  },
  {
    id: "hold_delete",
    label: "Hold",
    backgroundColor: HOBBIT_AREAS.hold_delete.colors.bg,
    labelColor: HOBBIT_AREAS.hold_delete.colors.text,
    position: { row: 1, col: 0 },
  },
  {
    id: "leave_action",
    label: "Leave",
    backgroundColor: HOBBIT_AREAS.leave_action.colors.bg,
    labelColor: HOBBIT_AREAS.leave_action.colors.text,
    position: { row: 1, col: 1 },
  },
];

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
  const { formState, openForm, closeForm, createHobbit } = useHobbitForm({
    projectId,
    onCreateHobbit,
  });

  const {
    selectedHobbit,
    currentOpenModal,
    openModal,
    closeModal,
    openNovelFromLeaveAction,
  } = useHobbitModals();

  const activeHobbits = useMemo(
    () =>
      hobbits.filter((h) => h.status === "active" || h.status === "released"),
    [hobbits]
  );

  const handleCanvasClick = useCallback(
    (position: { x: number; y: number }, areaId: string | null) => {
      if (!areaId) return;
      openForm(position, areaId);
    },
    [openForm]
  );

  const renderArea = useCallback((area: AreaConfig) => {
    const config = HOBBIT_AREAS[area.id as HobbitAreaType];

    const areaStyles: Record<string, { rotation: string; border: string }> = {
      design: { rotation: "rotate(-1deg)", border: "border-b border-r" },
      action: { rotation: "rotate(1deg)", border: "border-b" },
      hold_delete: { rotation: "rotate(1deg)", border: "border-r" },
      leave_action: { rotation: "rotate(-1deg)", border: "" },
    };

    const { rotation, border } = areaStyles[area.id] ?? {
      rotation: "",
      border: "",
    };

    return (
      <div
        key={area.id}
        className={`quadrant-bg relative p-3 md:p-10 ${border}`}
        style={{
          backgroundColor: config.colors.bg,
          borderColor: "#e5e7eb",
          borderStyle: "dashed",
        }}
        data-area-id={area.id}
      >
        <div
          className="inline-block select-none rounded-full bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-sm md:px-6 md:py-3"
          style={{
            borderColor: config.colors.border,
            color: config.colors.text,
            transform: rotation,
          }}
        >
          <span className="whitespace-nowrap text-xs tracking-wide md:text-base">
            {area.label}
          </span>
        </div>
      </div>
    );
  }, []);

  return (
    <div className="p-4 md:p-14 md:pl-20">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-visible" style={{ zIndex: 1 }}>
          <AxisLabels />

          <div
            className="rounded-2xl border border-white/60 bg-white/90 shadow-xl backdrop-blur-sm md:rounded-3xl"
            style={{ minHeight: "500px", overflow: "visible" }}
          >
            <MatrixCanvas
              areas={HOBBIT_AREA_CONFIGS}
              grid={{ rows: 2, cols: 2 }}
              onCanvasClick={handleCanvasClick}
              dragEndClickDelay={150}
              renderArea={renderArea}
              className="h-[500px] w-full cursor-crosshair md:h-[700px]"
              style={{ overflow: "visible" }}
            >
              {activeHobbits.map((hobbit) => (
                <Marker
                  key={hobbit.id}
                  id={hobbit.id}
                  position={hobbit.position}
                  areaId={hobbit.area}
                  data={hobbit}
                  onPositionChange={(pos) =>
                    onUpdateHobbit(hobbit.id, { position: pos })
                  }
                  onAreaChange={(newAreaId) =>
                    onUpdateHobbit(hobbit.id, {
                      area: newAreaId as HobbitAreaType,
                    })
                  }
                  onClick={() => {
                    if (
                      hobbit.area !== "hold_delete" &&
                      hobbit.area !== "leave_action"
                    ) {
                      onSelectHobbit(hobbit.id);
                    }
                  }}
                  color={getHobbitDotColor(hobbit.area, hobbit.status)}
                  size={20}
                  hoverScale={1.25}
                  className="hobbit-dot shadow-lg transition-all duration-300"
                  hoverClassName="z-50"
                  renderTooltip={({
                    position: tooltipPos,
                    onMouseEnter,
                    onMouseLeave,
                  }) => (
                    <HobbitTooltip
                      hobbit={hobbit}
                      position={{ top: tooltipPos.top, left: tooltipPos.left }}
                      onSelect={() => {
                        if (
                          hobbit.area !== "hold_delete" &&
                          hobbit.area !== "leave_action"
                        ) {
                          onSelectHobbit(hobbit.id);
                        }
                      }}
                      onDelete={() => openModal(hobbit, "deleteConfirm")}
                      onComplete={() => {
                        if (hobbit.area === "leave_action") {
                          openModal(hobbit, "leaveAction");
                        }
                      }}
                      onHoldDelete={() => openModal(hobbit, "holdDelete")}
                      onMouseEnter={onMouseEnter}
                      onMouseLeave={onMouseLeave}
                    />
                  )}
                />
              ))}
            </MatrixCanvas>
          </div>
        </div>
      </div>

      {formState && (
        <HobbitForm
          initialArea={formState.area}
          onSubmit={createHobbit}
          onCancel={closeForm}
        />
      )}

      {selectedHobbit && (
        <HobbitModals
          hobbit={selectedHobbit}
          openModal={currentOpenModal}
          onClose={closeModal}
          onDelete={() => onDeleteHobbit(selectedHobbit.id)}
          onUpdate={(updates) => onUpdateHobbit(selectedHobbit.id, updates)}
          onCreateNovel={onCreateNovel}
          onOpenNovelModal={openNovelFromLeaveAction}
        />
      )}
    </div>
  );
}

function AxisLabels() {
  return (
    <>
      <div className="absolute -left-16 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
        <ArrowUp className="h-6 w-6 text-orange-500" />
        <div
          className="rounded-full border border-orange-200/50 bg-gradient-to-r from-orange-100 to-orange-50 px-4 py-2 text-orange-600 shadow-md [writing-mode:vertical-rl]"
          style={{ transform: "rotate(180deg)" }}
        >
          <span className="text-sm tracking-wide">important</span>
        </div>
      </div>

      <div className="absolute -top-16 left-1/2 hidden -translate-x-1/2 items-center gap-3 md:flex">
        <div className="rounded-full border border-orange-200/50 bg-gradient-to-r from-orange-100 to-orange-50 px-4 py-2 text-orange-600 shadow-md">
          <span className="text-sm tracking-wide">do quickly</span>
        </div>
        <ArrowRight className="h-6 w-6 text-orange-500" />
      </div>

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
