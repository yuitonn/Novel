import type { Hobbit } from "@/types";
import { useCallback, useMemo, useState } from "react";
import type { HobbitModalType } from "../components/HobbitModals";
import { useModalManager } from "./useModalManager";

export function useHobbitModals() {
  const { openModals, openModal, closeModal } = useModalManager();
  const [selectedHobbit, setSelectedHobbit] = useState<Hobbit | null>(null);

  const handleOpenModal = useCallback(
    (hobbit: Hobbit, modalType: HobbitModalType) => {
      setSelectedHobbit(hobbit);
      openModal(modalType);
    },
    [openModal]
  );

  const handleCloseModal = useCallback(() => {
    closeModal(
      Object.keys(openModals).find(
        (key) => openModals[key as HobbitModalType]
      ) as HobbitModalType
    );
    setSelectedHobbit(null);
  }, [closeModal, openModals]);

  const handleOpenNovelFromLeaveAction = useCallback(() => {
    openModal("novel");
  }, [openModal]);

  const currentOpenModal = useMemo(() => {
    const modalTypes: HobbitModalType[] = [
      "novel",
      "deleteConfirm",
      "holdDelete",
      "leaveAction",
    ];
    return modalTypes.find((type) => openModals[type]) || null;
  }, [openModals]);

  return {
    selectedHobbit,
    currentOpenModal,
    openModal: handleOpenModal,
    closeModal: handleCloseModal,
    openNovelFromLeaveAction: handleOpenNovelFromLeaveAction,
  };
}
