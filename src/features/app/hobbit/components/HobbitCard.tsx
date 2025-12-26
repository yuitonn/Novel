import { HOBBIT_AREAS } from "@/domain";
import type { Hobbit, HobbitAreaType } from "@/types";
import {
  CheckCircle2,
  Circle,
  MoreVertical,
  MoveRight,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface HobbitCardProps {
  hobbit: Hobbit;
  quadrant: any;
  onSelect: () => void;
  onUpdate: (updates: Partial<Hobbit>) => void;
  onDelete: () => void;
}

export function HobbitCard({
  hobbit,
  quadrant,
  onSelect,
  onUpdate,
  onDelete,
}: HobbitCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [showQuadrantMenu, setShowQuadrantMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
        setShowQuadrantMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showBadge =
    quadrant.badge &&
    ((quadrant.id === "design" && !hobbit.hasDesign) ||
      (quadrant.id === "leave_action" && !hobbit.isLeft));

  const handleMoveArea = (newArea: HobbitAreaType) => {
    console.log("Moving hobbit to area:", newArea, "from:", hobbit.area);
    onUpdate({ area: newArea });
    setShowQuadrantMenu(false);
    setShowMenu(false);
  };

  return (
    <div className="group relative cursor-pointer rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-sm">
      <div className="absolute right-2 top-2" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="rounded p-1 opacity-0 transition-opacity hover:bg-gray-100 group-hover:opacity-100"
        >
          <MoreVertical className="h-4 w-4 text-gray-500" />
        </button>

        {showMenu && (
          <div className="absolute right-0 z-10 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg">
            <button
              onClick={() => setShowQuadrantMenu(!showQuadrantMenu)}
              className="flex w-full items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
            >
              <MoveRight className="h-4 w-4" />
              <span>象限を移動</span>
            </button>
            {showQuadrantMenu && (
              <div className="border-t">
                {Object.values(HOBBIT_AREAS).map(
                  (q) =>
                    q.id !== hobbit.area && (
                      <button
                        key={q.id}
                        onClick={() => handleMoveArea(q.id)}
                        className={`w-full px-8 py-2 text-left text-sm hover:bg-gray-50`}
                        style={{ color: q.colors.text }}
                      >
                        {q.label}
                      </button>
                    )
                )}
              </div>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm("このHobbitを削除しますか？")) {
                  onDelete();
                }
                setShowMenu(false);
              }}
              className="flex w-full items-center gap-2 border-t px-4 py-2 text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
              <span>削除</span>
            </button>
          </div>
        )}
      </div>

      <div onClick={onSelect}>
        {showBadge && (
          <div className="mb-2">
            <span
              className={`inline-block px-2 py-1 ${quadrant.badgeColor} rounded text-xs text-white`}
            >
              {quadrant.badge}
            </span>
          </div>
        )}

        <div className="flex items-start gap-2 pr-6">
          {hobbit.area === "design" && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpdate({ hasDesign: !hobbit.hasDesign });
              }}
              className="mt-1 flex-shrink-0"
            >
              {hobbit.hasDesign ? (
                <CheckCircle2 className="h-5 w-5 text-blue-600" />
              ) : (
                <Circle className="h-5 w-5 text-gray-400" />
              )}
            </button>
          )}

          {hobbit.area === "leave_action" && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpdate({ isLeft: !hobbit.isLeft });
              }}
              className="mt-1 flex-shrink-0"
            >
              {hobbit.isLeft ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <Circle className="h-5 w-5 text-gray-400" />
              )}
            </button>
          )}

          <div className="flex-1">
            <h4 className="mb-1 text-gray-900">{hobbit.title}</h4>
            {hobbit.description && (
              <p className="text-sm text-gray-600">{hobbit.description}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
