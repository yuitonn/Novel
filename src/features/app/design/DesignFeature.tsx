import { useHobbits } from "@/features/app/hobbit";
import type { Hobbit } from "@/types";
import { PenTool } from "lucide-react";
import { Navigate, useNavigate, useParams } from "react-router";

/**
 * DesignFeature - Design一覧機能のメインコンポーネント
 */
export function DesignFeature() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { allHobbits } = useHobbits();

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  const handleSelectHobbit = (hobbitId: string) => {
    navigate(`/projects/${projectId}/hobbits/${hobbitId}`);
  };

  return (
    <DesignListView
      projectId={projectId}
      hobbits={allHobbits}
      onSelectHobbit={handleSelectHobbit}
    />
  );
}

// 内部コンポーネント: Design一覧表示
interface DesignListViewProps {
  projectId: string;
  hobbits: Hobbit[];
  onSelectHobbit: (hobbitId: string) => void;
}

function DesignListView({
  projectId,
  hobbits,
  onSelectHobbit,
}: DesignListViewProps) {
  // Design象限のHobbitのみ表示
  const designHobbits = hobbits.filter(
    (h) => h.projectId === projectId && h.quadrant === "design"
  );

  return (
    <div className="mx-auto max-w-5xl p-12">
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-pink-200/50 bg-gradient-to-r from-pink-100 to-pink-50 px-8 py-4 shadow-lg">
          <PenTool className="h-6 w-6 text-pink-600" />
          <h2 className="text-pink-900">設計中のHobbit</h2>
        </div>
        <p className="tracking-wide text-gray-600">
          タスクを分解・設計して実行可能にしましょう
        </p>
      </div>

      {designHobbits.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-pink-300 bg-gradient-to-br from-pink-50 to-white py-32 text-center">
          <PenTool className="mx-auto mb-4 h-16 w-16 text-pink-400" />
          <p className="mb-2 tracking-wide text-gray-500">
            まだ設計中のHobbitがありません
          </p>
          <p className="text-sm tracking-wide text-gray-400">
            Hobbitマトリクスから設計を開始しましょう
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {designHobbits.map((hobbit) => (
            <button
              key={hobbit.id}
              onClick={() => onSelectHobbit(hobbit.id)}
              className="w-full overflow-hidden rounded-3xl border border-white/60 bg-white/95 text-left shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.01] hover:shadow-xl"
            >
              <div className="border-b border-pink-200/50 bg-gradient-to-r from-pink-50 to-pink-100/50 p-6">
                <div className="mb-2 flex items-start justify-between">
                  <h3 className="flex-1 text-gray-900">{hobbit.title}</h3>
                  <div className="rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm tracking-wide text-pink-700 shadow-sm">
                    Design
                  </div>
                </div>
                {hobbit.description && (
                  <p className="leading-relaxed tracking-wide text-pink-700">
                    {hobbit.description}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// 後方互換性のためのエイリアス
export { DesignFeature as DesignListView };
