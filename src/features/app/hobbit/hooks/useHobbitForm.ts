import type { Hobbit, HobbitAreaType } from "@/types";
import { useCallback, useState } from "react";

interface FormState {
  area: HobbitAreaType;
  position: { x: number; y: number };
}

interface UseHobbitFormOptions {
  projectId: string;
  onCreateHobbit: (
    hobbit: Hobbit,
    designData?: Array<{ title: string; items: string[] }>
  ) => void;
}

export function useHobbitForm({
  projectId,
  onCreateHobbit,
}: UseHobbitFormOptions) {
  const [formState, setFormState] = useState<FormState | null>(null);

  const openForm = useCallback(
    (position: { x: number; y: number }, areaId: string) => {
      setFormState({ area: areaId as HobbitAreaType, position });
    },
    []
  );

  const closeForm = useCallback(() => {
    setFormState(null);
  }, []);

  const createHobbit = useCallback(
    (data: {
      title: string;
      description?: string;
      area: HobbitAreaType;
      designs?: Array<{ title: string; items: string[] }>;
    }) => {
      const newHobbit: Hobbit = {
        id: crypto.randomUUID(),
        projectId,
        title: data.title,
        description: data.description,
        area: data.area,
        position: formState?.position,
        hasDesign: data.area === "action",
        isLeft: false,
        status: "active",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      onCreateHobbit(newHobbit, data.designs);
      setFormState(null);
    },
    [projectId, formState, onCreateHobbit]
  );

  return {
    formState,
    openForm,
    closeForm,
    createHobbit,
  };
}
