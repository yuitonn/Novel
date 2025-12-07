import { CheckCircle2, Circle, MoreVertical, Pencil, Trash2, MoveRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { Hobbit, QuadrantType } from '../../../types';
import { QUADRANTS } from '../../../constants/quadrants';

interface HobbitCardProps {
  hobbit: Hobbit;
  quadrant: any;
  onSelect: () => void;
  onUpdate: (updates: Partial<Hobbit>) => void;
  onDelete: () => void;
}

export function HobbitCard({ hobbit, quadrant, onSelect, onUpdate, onDelete }: HobbitCardProps) {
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
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showBadge = quadrant.badge && 
    ((quadrant.id === 'design' && !hobbit.hasDesign) || 
     (quadrant.id === 'leave_action' && !hobbit.isLeft));

  const handleMoveQuadrant = (newQuadrant: QuadrantType) => {
    onUpdate({ quadrant: newQuadrant });
    setShowQuadrantMenu(false);
    setShowMenu(false);
  };

  return (
    <div 
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow cursor-pointer relative group"
    >
      <div className="absolute top-2 right-2" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="p-1 rounded hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <MoreVertical className="w-4 h-4 text-gray-500" />
        </button>
        
        {showMenu && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
            <button
              onClick={() => setShowQuadrantMenu(!showQuadrantMenu)}
              className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
            >
              <MoveRight className="w-4 h-4" />
              <span>象限を移動</span>
            </button>
            {showQuadrantMenu && (
              <div className="border-t">
                {Object.values(QUADRANTS).map((q) => (
                  q.id !== hobbit.quadrant && (
                    <button
                      key={q.id}
                      onClick={() => handleMoveQuadrant(q.id)}
                      className={`w-full text-left px-8 py-2 text-sm ${q.textColor} hover:bg-gray-50`}
                    >
                      {q.label}
                    </button>
                  )
                ))}
              </div>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm('このHobbitを削除しますか？')) {
                  onDelete();
                }
                setShowMenu(false);
              }}
              className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 border-t"
            >
              <Trash2 className="w-4 h-4" />
              <span>削除</span>
            </button>
          </div>
        )}
      </div>

      <div onClick={onSelect}>
        {showBadge && (
          <div className="mb-2">
            <span className={`inline-block px-2 py-1 ${quadrant.badgeColor} text-white text-xs rounded`}>
              {quadrant.badge}
            </span>
          </div>
        )}
        
        <div className="flex items-start gap-2 pr-6">
          {hobbit.quadrant === 'design' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpdate({ hasDesign: !hobbit.hasDesign });
              }}
              className="mt-1 flex-shrink-0"
            >
              {hobbit.hasDesign ? (
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400" />
              )}
            </button>
          )}
          
          {hobbit.quadrant === 'leave_action' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpdate({ isLeft: !hobbit.isLeft });
              }}
              className="mt-1 flex-shrink-0"
            >
              {hobbit.isLeft ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400" />
              )}
            </button>
          )}
          
          <div className="flex-1">
            <h4 className="text-gray-900 mb-1">{hobbit.title}</h4>
            {hobbit.description && (
              <p className="text-sm text-gray-600">{hobbit.description}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
