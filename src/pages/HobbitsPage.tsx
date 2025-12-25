import { ActionView } from "@/features/action";
import { DesignView, useDesigns } from "@/features/design";
import { HobbitCanvas, HobbitCheckView, useHobbits } from "@/features/hobbit";
import { useNovels } from "@/features/novel";
import { Navigate, useNavigate, useParams } from "react-router";

/**
 * HobbitsPage - Hobbit一覧/詳細ページ
 * /projects/:projectId/hobbits でHobbitCanvas
 * /projects/:projectId/hobbits/:hobbitId でHobbit詳細
 * Requirements: 3.2, 3.3
 */
export function HobbitsPage() {
  const { projectId, hobbitId } = useParams();
  const navigate = useNavigate();
  const { hobbits, createHobbit, updateHobbit, deleteHobbit, getHobbitById } =
    useHobbits(projectId);
  const { designs, createDesign, updateDesign, deleteDesign } =
    useDesigns(hobbitId);
  const { allDesigns } = useDesigns();
  const { createNovel } = useNovels(projectId);

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  const handleSelectHobbit = (id: string) => {
    navigate(`/projects/${projectId}/hobbits/${id}`);
  };

  // Hobbit詳細表示
  if (hobbitId) {
    const selectedHobbit = getHobbitById(hobbitId);

    if (!selectedHobbit) {
      return <Navigate to={`/projects/${projectId}/hobbits`} replace />;
    }

    const handleCreateNovel = (novel: Parameters<typeof createNovel>[0]) => {
      createNovel(novel);
      navigate(`/projects/${projectId}/novels`);
    };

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

  // Hobbit一覧（HobbitCanvas）
  return (
    <HobbitCanvas
      projectId={projectId}
      hobbits={hobbits}
      onSelectHobbit={handleSelectHobbit}
      onCreateHobbit={createHobbit}
      onUpdateHobbit={updateHobbit}
      onDeleteHobbit={deleteHobbit}
      onCreateNovel={(novel) => {
        createNovel(novel);
        navigate(`/projects/${projectId}/novels`);
      }}
    />
  );
}
