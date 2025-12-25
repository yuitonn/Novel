import { NovelDetail, NovelView } from "@/features/novel";
import { useAppData } from "@/hooks/useAppData";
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
  const { hobbits, designs, novels, setHobbits, setNovels } = useAppData();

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
    const selectedNovel = novels.find((n) => n.id === novelId);

    if (!selectedNovel) {
      return <Navigate to={`/projects/${projectId}/novels`} replace />;
    }

    const novelHobbit = hobbits.find((h) => h.id === selectedNovel.hobbitId);
    const novelDesign = designs.find((d) => d.id === selectedNovel.designId);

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
        onUpdate={(id, updates) => {
          setNovels(
            novels.map((n) => (n.id === id ? { ...n, ...updates } : n))
          );
        }}
        onDelete={(id) => {
          const novelToDelete = novels.find((n) => n.id === id);
          setNovels(novels.filter((n) => n.id !== id));

          // Novelに紐づいているHobbitも削除
          if (novelToDelete) {
            setHobbits(hobbits.filter((h) => h.id !== novelToDelete.hobbitId));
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
      hobbits={hobbits}
      designs={designs}
      novels={novels}
      onSelectNovel={handleSelectNovel}
      onDeleteNovel={(id) => {
        const novelToDelete = novels.find((n) => n.id === id);
        setNovels(novels.filter((n) => n.id !== id));

        if (novelToDelete) {
          setHobbits(hobbits.filter((h) => h.id !== novelToDelete.hobbitId));
        }
      }}
    />
  );
}
