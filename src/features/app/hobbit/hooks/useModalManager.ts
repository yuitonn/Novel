import { useCallback, useMemo, useState } from "react";

export type ModalType =
  | "novel"
  | "deleteConfirm"
  | "holdDelete"
  | "leaveAction";

type ModalState = Record<ModalType, boolean>;

interface UseModalManagerReturn {
  /** 各モーダルの開閉状態 */
  openModals: ModalState;
  /** いずれかのモーダルが開いているか */
  isAnyModalOpen: boolean;
  /** 指定したモーダルを開く */
  openModal: (type: ModalType) => void;
  /** 指定したモーダルを閉じる */
  closeModal: (type: ModalType) => void;
  /** 全てのモーダルを閉じる */
  closeAllModals: () => void;
}

const initialState: ModalState = {
  novel: false,
  deleteConfirm: false,
  holdDelete: false,
  leaveAction: false,
};

/**
 * useModalManager - 複数モーダルの状態を管理するカスタムフック
 *
 * 特徴:
 * - 一度に1つのモーダルのみ開く（相互排他）
 * - NovelModalを開く時はLeaveActionModalを自動で閉じる
 *
 * @example
 * ```tsx
 * const { openModals, isAnyModalOpen, openModal, closeModal } = useModalManager();
 *
 * // モーダルを開く
 * openModal('novel');
 *
 * // モーダルの状態を確認
 * if (openModals.novel) { ... }
 * ```
 */
export function useModalManager(): UseModalManagerReturn {
  const [openModals, setOpenModals] = useState<ModalState>(initialState);

  const isAnyModalOpen = useMemo(
    () => Object.values(openModals).some(Boolean),
    [openModals]
  );

  const openModal = useCallback((type: ModalType) => {
    setOpenModals((prev) => {
      // 全てのモーダルを閉じてから指定したモーダルを開く
      const newState = { ...initialState };
      newState[type] = true;
      return newState;
    });
  }, []);

  const closeModal = useCallback((type: ModalType) => {
    setOpenModals((prev) => ({
      ...prev,
      [type]: false,
    }));
  }, []);

  const closeAllModals = useCallback(() => {
    setOpenModals(initialState);
  }, []);

  return {
    openModals,
    isAnyModalOpen,
    openModal,
    closeModal,
    closeAllModals,
  };
}
