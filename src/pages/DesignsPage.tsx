import { DesignListView } from "@/features/design";
import { useAppData } from "@/hooks/useAppData";
import { Navigate, useNavigate, useParams } from "react-router";

/**
 * DesignsPage - Design一覧ページ
 * /projects/:projectId/designs でDesignListView
 * Requirements: 4.2
 */
export function DesignsPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { hobbits } = useAppData();

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  const handleSelectHobbit = (hobbitId: string) => {
    navigate(`/projects/${projectId}/hobbits/${hobbitId}`);
  };

  return (
    <DesignListView
      projectId={projectId}
      hobbits={hobbits}
      onSelectHobbit={handleSelectHobbit}
    />
  );
}
