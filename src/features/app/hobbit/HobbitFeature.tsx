import { ActionFeature } from "@/features/app/action";
import { DesignView, useDesigns } from "@/features/app/design";
import { useNovels } from "@/features/app/novel";
import type { Novel } from "@/types";
import { Navigate, useNavigate, useParams } from "react-router";
import { HobbitCanvasView, HobbitCheckView } from "./components";
import { useHobbits } from "./hooks/useHobbits";

/**
 * HobbitFeature - Hobbit機能のメインコンポーネント
 * 一覧表示と詳細表示を内部で切り替え
 */
export function HobbitFeature() {
  const { projectId, hobbitId } = useParams();
  const navigate = useNavigate();

  const { hobbits, createHobbit, updateHobbit, deleteHobbit, getHobbitById } =
    useHobbits(projectId);
  const { designs, createDesign, updateDesign, deleteDesign } =
    useDesigns(hobbitId);
  const { createNovel } = useNovels(projectId);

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
          onDeleteDesign={deleteDesign}
          onUpdateHobbit={(updates) => updateHobbit(hobbitId, updates)}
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
      <ActionFeature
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
