import React, { useRef, useState } from 'react';
import { ArrowUp, ArrowRight } from 'lucide-react';
import type { Hobbit, QuadrantType, Novel } from '../../../types';
import { HobbitDot } from './HobbitDot';
import { HobbitForm } from './HobbitForm';

const QUADRANTS = {
  design: {
    id: 'design' as QuadrantType,
    label: 'Design',
    bgColor: '#FCE4EC',
    borderColor: '#F8BBD0',
    textColor: '#C2185B',
  },
  action: {
    id: 'action' as QuadrantType,
    label: 'Action',
    bgColor: '#E3F2FD',
    borderColor: '#90CAF9',
    textColor: '#1976D2',
  },
  hold_delete: {
    id: 'hold_delete' as QuadrantType,
    label: 'Hold or delete',
    bgColor: '#F3E5F5',
    borderColor: '#CE93D8',
    textColor: '#7B1FA2',
  },
  leave_action: {
    id: 'leave_action' as QuadrantType,
    label: 'Leave or Action',
    bgColor: '#FFF9C4',
    borderColor: '#FFF59D',
    textColor: '#F57C00',
  },
};

interface HobbitCanvasProps {
  projectId: string;
  hobbits: Hobbit[];
  onSelectHobbit: (hobbitId: string) => void;
  onCreateHobbit: (hobbit: Hobbit, designData?: Array<{ title: string; items: string[] }>) => void;
  onUpdateHobbit: (id: string, updates: Partial<Hobbit>) => void;
  onDeleteHobbit: (id: string) => void;
  onCreateNovel: (novel: Novel) => void;
}

export function HobbitCanvas({
  projectId,
  hobbits,
  onSelectHobbit,
  onCreateHobbit,
  onUpdateHobbit,
  onDeleteHobbit,
  onCreateNovel,
}: HobbitCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedQuadrant, setSelectedQuadrant] = useState<QuadrantType>('design');
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number } | null>(null);
  const [isDraggingHobbit, setIsDraggingHobbit] = useState(false);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // ドラッグ直後は無視
    if (isDraggingHobbit) {
      return;
    }

    // HobbitDotやツールチップ、ボタンからのイベントは無視
    const target = e.target as HTMLElement;
    if (
      target.closest('.hobbit-dot') ||
      target.closest('.hobbit-tooltip') ||
      target.closest('button')
    ) {
      return;
    }

    const rect = canvasRef.current!.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    let quadrant: QuadrantType = 'design';

    if (x < 50 && y < 50) quadrant = 'design';
    else if (x >= 50 && y < 50) quadrant = 'action';
    else if (x < 50 && y >= 50) quadrant = 'hold_delete';
    else quadrant = 'leave_action';

    setSelectedQuadrant(quadrant);
    setClickPosition({ x, y });
    setShowForm(true);
  };

  const handleDragEnd = () => {
    setIsDraggingHobbit(true);
    // 短時間後にフラグをリセット
    setTimeout(() => {
      setIsDraggingHobbit(false);
    }, 150);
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
      hasDesign: data.quadrant === 'action',
      isLeft: false,
      status: 'active',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onCreateHobbit(newHobbit, data.designs);
    setShowForm(false);
    setClickPosition(null);
  };

  const getPositionForHobbit = (hobbit: Hobbit, index: number) => {
    // 保存されたpositionがあればそれを使う
    if (hobbit.position) {
      return hobbit.position;
    }

    // なければquadrantから自動計算
    const quadrant = hobbit.quadrant;
    let baseX = 0,
      baseY = 0;

    if (quadrant === 'design') {
      baseX = 25;
      baseY = 25;
    } else if (quadrant === 'action') {
      baseX = 75;
      baseY = 25;
    } else if (quadrant === 'hold_delete') {
      baseX = 25;
      baseY = 75;
    } else {
      baseX = 75;
      baseY = 75;
    }

    const offset =
      (index - Math.floor(hobbits.filter((h) => h.quadrant === quadrant).length / 2)) * 8;
    return { x: baseX + offset, y: baseY + (index % 2 === 0 ? 5 : -5) };
  };

  return (
    <div className="p-4 md:p-14 md:pl-20">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-visible" style={{ zIndex: 1 }}>
          {/* Vertical Axis - Important (left side) - Hide on mobile */}
          <div className="hidden md:flex absolute -left-16 top-1/2 -translate-y-1/2 flex-col items-center gap-3">
            <ArrowUp className="w-6 h-6 text-orange-500" />
            <div
              className="px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 rounded-full text-orange-600 shadow-md border border-orange-200/50 [writing-mode:vertical-rl]"
              style={{ transform: 'rotate(180deg)' }}
            >
              <span className="text-sm tracking-wide">important</span>
            </div>
          </div>

          {/* Horizontal Axis - Do quickly (top) - Hide on mobile */}
          <div className="hidden md:flex absolute -top-16 left-1/2 -translate-x-1/2 items-center gap-3">
            <div className="px-4 py-2 bg-gradient-to-r from-orange-100 to-orange-50 rounded-full text-orange-600 shadow-md border border-orange-200/50">
              <span className="text-sm tracking-wide">do quickly</span>
            </div>
            <ArrowRight className="w-6 h-6 text-orange-500" />
          </div>

          {/* Mobile Axes Labels */}
          <div className="md:hidden mb-4 flex justify-between items-center px-2">
            <div className="flex items-center gap-2">
              <ArrowUp className="w-4 h-4 text-orange-500" />
              <span className="text-xs text-orange-600">重要度</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-orange-600">緊急度</span>
              <ArrowRight className="w-4 h-4 text-orange-500" />
            </div>
          </div>

          {/* Canvas */}
          <div
            className="bg-white/90 backdrop-blur-sm rounded-2xl md:rounded-3xl shadow-xl border border-white/60"
            style={{ minHeight: '500px', overflow: 'visible' }}
          >
            <div
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="relative grid grid-cols-2 grid-rows-2 w-full h-[500px] md:h-[700px] cursor-crosshair"
              style={{ overflow: 'visible' }}
            >
              {/* Design */}
              <div
                className="border-r border-b p-3 md:p-10 quadrant-bg relative"
                style={{
                  backgroundColor: QUADRANTS.design.bgColor,
                  borderColor: '#e5e7eb',
                  borderStyle: 'dashed',
                }}
              >
                <div
                  className="inline-block px-3 py-1.5 md:px-6 md:py-3 rounded-full shadow-md bg-white/90 backdrop-blur-sm select-none"
                  style={{
                    borderColor: QUADRANTS.design.borderColor,
                    color: QUADRANTS.design.textColor,
                    transform: 'rotate(-1deg)',
                  }}
                >
                  <span className="text-xs md:text-base tracking-wide">Design</span>
                </div>
              </div>

              {/* Action */}
              <div
                className="border-b p-3 md:p-10 quadrant-bg relative"
                style={{
                  backgroundColor: QUADRANTS.action.bgColor,
                  borderColor: '#e5e7eb',
                  borderStyle: 'dashed',
                }}
              >
                <div
                  className="inline-block px-3 py-1.5 md:px-6 md:py-3 rounded-full shadow-md bg-white/90 backdrop-blur-sm select-none"
                  style={{
                    borderColor: QUADRANTS.action.borderColor,
                    color: QUADRANTS.action.textColor,
                    transform: 'rotate(1deg)',
                  }}
                >
                  <span className="text-xs md:text-base tracking-wide">Action</span>
                </div>
              </div>

              {/* Hold or delete */}
              <div
                className="border-r p-3 md:p-10 quadrant-bg relative"
                style={{
                  backgroundColor: QUADRANTS.hold_delete.bgColor,
                  borderColor: '#e5e7eb',
                  borderStyle: 'dashed',
                }}
              >
                <div
                  className="inline-block px-3 py-1.5 md:px-6 md:py-3 rounded-full shadow-md bg-white/90 backdrop-blur-sm select-none"
                  style={{
                    borderColor: QUADRANTS.hold_delete.borderColor,
                    color: QUADRANTS.hold_delete.textColor,
                    transform: 'rotate(1deg)',
                  }}
                >
                  <span className="text-xs md:text-base tracking-wide whitespace-nowrap">Hold</span>
                </div>
              </div>

              {/* Leave or Action */}
              <div
                className="p-3 md:p-10 quadrant-bg relative"
                style={{
                  backgroundColor: QUADRANTS.leave_action.bgColor,
                  borderColor: '#e5e7eb',
                  borderStyle: 'dashed',
                }}
              >
                <div
                  className="inline-block px-3 py-1.5 md:px-6 md:py-3 rounded-full shadow-md bg-white/90 backdrop-blur-sm select-none"
                  style={{
                    borderColor: QUADRANTS.leave_action.borderColor,
                    color: QUADRANTS.leave_action.textColor,
                    transform: 'rotate(-1deg)',
                  }}
                >
                  <span className="text-xs md:text-base tracking-wide whitespace-nowrap">
                    Leave
                  </span>
                </div>
              </div>

              {/* Hobbit Dots */}
              {hobbits
                .filter((h) => h.status === 'active' || h.status === 'released')
                .map((hobbit, index) => {
                  const pos = getPositionForHobbit(hobbit, index);
                  return (
                    <HobbitDot
                      key={hobbit.id}
                      hobbit={hobbit}
                      position={{ x: pos.x, y: pos.y }}
                      onSelect={() => {
                        // Hold or deleteとLeave or Actionは詳細画面に遷移しない
                        if (
                          hobbit.quadrant !== 'hold_delete' &&
                          hobbit.quadrant !== 'leave_action'
                        ) {
                          onSelectHobbit(hobbit.id);
                        }
                      }}
                      onUpdate={(updates) => onUpdateHobbit(hobbit.id, updates)}
                      onDelete={() => onDeleteHobbit(hobbit.id)}
                      onCreateNovel={(novel) => {
                        // Novelを親コンポーネントに渡す必要があるため、propsで受け取る
                        onCreateNovel(novel);
                      }}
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
