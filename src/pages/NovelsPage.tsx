import { useDesigns } from "@/features/design";
import { useHobbits } from "@/features/hobbit";
import { NovelDetail, NovelView, useNovels } from "@/features/novel";
import { Navigate, useNavigate, useParams } from "react-router";

/**
 * NovelsPage - Novel一覧/詳細ページ
 * /projects/:projectId/novels でNovelView
 * /projects/:projectId/novels/:novelId でNovelDetail
 * Requirements: 5.2, 5.3
 */
export function NovelsPage() {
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
          const novelToDelete = getNovelById(id);
          deleteNovel(id);

          // Novelに紐づいているHobbitも削除
          if (novelToDelete) {
            deleteHobbit(novelToDelete.hobbitId);
          }

          handleBackToNovels();
        }}
        onBack={handleBackToNovels}
      />
    );
  }

  // Novel一覧
  return (
    <NovelView
      projectId={projectId}
      hobbits={allHobbits}
      designs={allDesigns}
      novels={novels}
      onSelectNovel={handleSelectNovel}
      onDeleteNovel={(id) => {
        const novelToDelete = getNovelById(id);
        deleteNovel(id);

        if (novelToDelete) {
          deleteHobbit(novelToDelete.hobbitId);
        }
      }}
    />
  );
}
