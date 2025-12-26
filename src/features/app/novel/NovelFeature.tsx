import { useDesigns } from "@/features/app/design";
import { useHobbits } from "@/features/app/hobbit";
import { Navigate, useNavigate, useParams } from "react-router";
import { NovelDetail, NovelListView } from "./components";
import { useNovels } from "./hooks/useNovels";

/**
 * NovelFeature - Novel機能のメインコンポーネント
 * 一覧表示と詳細表示を内部で切り替え
 */
export function NovelFeature() {
  const { projectId, novelId } = useParams();
  const navigate = useNavigate();
  const { allHobbits, deleteHobbit } = useHobbits();
  const { allDesigns } = useDesigns();
  const { novels, updateNovel, deleteNovel, getNovelById } =
    useNovels(projectId);

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  const handleSelectNovel = (id: string) => {
    navigate(`/projects/${projectId}/novels/${id}`);
  };

  const handleBackToNovels = () => {
    navigate(`/projects/${projectId}/novels`);
  };

  const handleDeleteNovelWithHobbit = (novelId: string) => {
    const novelToDelete = getNovelById(novelId);
    deleteNovel(novelId);

    if (novelToDelete) {
      deleteHobbit(novelToDelete.hobbitId);
    }
  };

  // Novel詳細表示
  if (novelId) {
    const selectedNovel = getNovelById(novelId);

    if (!selectedNovel) {
      return <Navigate to={`/projects/${projectId}/novels`} replace />;
    }

    const novelHobbit = allHobbits.find((h) => h.id === selectedNovel.hobbitId);
    const novelDesign = allDesigns.find((d) => d.id === selectedNovel.designId);

    if (!novelHobbit) {
      return (
        <div className="py-20 text-center text-gray-500">
          Hobbitが見つかりません
        </div>
      );
    }

    return (
      <NovelDetail
        novel={selectedNovel}
        hobbit={novelHobbit}
        design={novelDesign}
        onUpdate={updateNovel}
        onDelete={(id) => {
          handleDeleteNovelWithHobbit(id);
          handleBackToNovels();
        }}
        onBack={handleBackToNovels}
      />
    );
  }

  // Novel一覧
  return (
    <NovelListView
      projectId={projectId}
      hobbits={allHobbits}
      designs={allDesigns}
      novels={novels}
      onSelectNovel={handleSelectNovel}
      onDeleteNovel={handleDeleteNovelWithHobbit}
    />
  );
}
