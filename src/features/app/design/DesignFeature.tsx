import { useHobbits } from "@/features/app/hobbit";
import { Navigate, useNavigate, useParams } from "react-router";
import { DesignListView } from "./components";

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
