import { ActionView } from "@/features/action";
import { DesignView } from "@/features/design";
import { HobbitCanvas, HobbitCheckView } from "@/features/hobbit";
import { useAppData } from "@/hooks/useAppData";
import type { Design, Hobbit } from "@/types";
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
  const { hobbits, designs, novels, setHobbits, setDesigns, setNovels } =
    useAppData();

  if (!projectId) {
    return <Navigate to="/projects" replace />;
  }

  const projectHobbits = hobbits.filter((h) => h.projectId === projectId);

  const handleSelectHobbit = (id: string) => {
    navigate(`/projects/${projectId}/hobbits/${id}`);
  };

  const handleCreateHobbitWithDesigns = (
    hobbit: Hobbit,
    designData?: Array<{ title: string; items: string[] }>
  ) => {
    setHobbits([...hobbits, hobbit]);

    if (designData && designData.length > 0) {
      const newDesigns: Design[] = designData.map((d, index) => ({
        id: `${hobbit.id}-design-${index}`,
        hobbitId: hobbit.id,
        title: d.title,
        description: undefined,
        items: d.items.map((itemTitle, itemIndex) => ({
          id: `${hobbit.id}-design-${index}-item-${itemIndex}`,
          title: itemTitle,
          order: itemIndex,
          completed: false,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        })),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }));
      setDesigns([...designs, ...newDesigns]);
    }
  };

  // Hobbit詳細表示
  if (hobbitId) {
    const selectedHobbit = hobbits.find((h) => h.id === hobbitId);

    if (!selectedHobbit) {
      return <Navigate to={`/projects/${projectId}/hobbits`} replace />;
    }

    const hobbitDesigns = designs.filter((d) => d.hobbitId === hobbitId);

    const handleCreateNovel = (novel: (typeof novels)[0]) => {
      setNovels([...novels, novel]);
      setDesigns(designs.filter((d) => d.hobbitId !== novel.hobbitId));
      navigate(`/projects/${projectId}/novels`);
    };

    // quadrantに応じて適切なビューを表示
    if (selectedHobbit.quadrant === "design") {
      return (
        <DesignView
          hobbitId={hobbitId}
          hobbit={selectedHobbit}
          designs={hobbitDesigns}
          onCreateDesign={(design) => setDesigns([...designs, design])}
          onUpdateDesign={(id, updates) => {
            setDesigns(
              designs.map((d) =>
                d.id === id ? { ...d, ...updates, updatedAt: Date.now() } : d
              )
            );
          }}
          onDeleteDesign={(id) => {
            setDesigns(designs.filter((d) => d.id !== id));
          }}
          onUpdateHobbit={(updates) => {
            setHobbits(
              hobbits.map((h) =>
                h.id === hobbitId
                  ? { ...h, ...updates, updatedAt: Date.now() }
                  : h
              )
            );
          }}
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
          onUpdateHobbit={(updates) => {
            setHobbits(
              hobbits.map((h) =>
                h.id === hobbitId
                  ? { ...h, ...updates, updatedAt: Date.now() }
                  : h
              )
            );
          }}
          onCreateNovel={handleCreateNovel}
        />
      );
    }

    // action quadrant
    return (
      <ActionView
        hobbitId={hobbitId}
        hobbit={selectedHobbit}
        designs={hobbitDesigns}
        onUpdateDesign={(id, updates) => {
          setDesigns(
            designs.map((d) =>
              d.id === id ? { ...d, ...updates, updatedAt: Date.now() } : d
            )
          );
        }}
        onUpdateHobbit={(updates) => {
          setHobbits(
            hobbits.map((h) =>
              h.id === hobbitId
                ? { ...h, ...updates, updatedAt: Date.now() }
                : h
            )
          );
        }}
        onCreateNovel={handleCreateNovel}
      />
    );
  }

  // Hobbit一覧（HobbitCanvas）
  return (
    <HobbitCanvas
      projectId={projectId}
      hobbits={projectHobbits}
      onSelectHobbit={handleSelectHobbit}
      onCreateHobbit={handleCreateHobbitWithDesigns}
      onUpdateHobbit={(id, updates) => {
        setHobbits(
          hobbits.map((h) =>
            h.id === id ? { ...h, ...updates, updatedAt: Date.now() } : h
          )
        );
      }}
      onDeleteHobbit={(id) => {
        setHobbits(hobbits.filter((h) => h.id !== id));
      }}
      onCreateNovel={(novel) => {
        setNovels([...novels, novel]);
        setDesigns(designs.filter((d) => d.hobbitId !== novel.hobbitId));
        navigate(`/projects/${projectId}/novels`);
      }}
    />
  );
}
