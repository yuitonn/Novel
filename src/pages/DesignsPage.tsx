import { DesignListView } from "@/features/design";
import { useHobbits } from "@/features/hobbit";
import { Navigate, useNavigate, useParams } from "react-router";

/**
 * DesignsPage - Design一覧ページ
 * /projects/:projectId/designs でDesignListView
 * Requirements: 4.2
 */
export function DesignsPage() {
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
