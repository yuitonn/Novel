import { act, renderHook } from "@testing-library/react";
import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { useModalManager, type ModalType } from "./useModalManager";

const modalTypes: ModalType[] = [
  "novel",
  "deleteConfirm",
  "holdDelete",
  "leaveAction",
];

describe("useModalManager", () => {
  it("should return all modals closed initially", () => {
    const { result } = renderHook(() => useModalManager());

    expect(result.current.openModals).toEqual({
      novel: false,
      deleteConfirm: false,
      holdDelete: false,
      leaveAction: false,
    });
    expect(result.current.isAnyModalOpen).toBe(false);
  });

  it("should provide open/close functions", () => {
    const { result } = renderHook(() => useModalManager());

    expect(typeof result.current.openModal).toBe("function");
    expect(typeof result.current.closeModal).toBe("function");
    expect(typeof result.current.closeAllModals).toBe("function");
  });

  it("should open specified modal", () => {
    const { result } = renderHook(() => useModalManager());

    act(() => {
      result.current.openModal("novel");
    });

    expect(result.current.openModals.novel).toBe(true);
    expect(result.current.isAnyModalOpen).toBe(true);
  });

  it("should close specified modal", () => {
    const { result } = renderHook(() => useModalManager());

    act(() => {
      result.current.openModal("novel");
    });

    act(() => {
      result.current.closeModal("novel");
    });

    expect(result.current.openModals.novel).toBe(false);
    expect(result.current.isAnyModalOpen).toBe(false);
  });

  it("should close all modals", () => {
    const { result } = renderHook(() => useModalManager());

    act(() => {
      result.current.openModal("novel");
    });

    act(() => {
      result.current.closeAllModals();
    });

    expect(result.current.isAnyModalOpen).toBe(false);
  });

  /**
   * Property 2: Modal Exclusivity
   * For any sequence of modal open operations, only one modal can be open at a time.
   * When NovelModal is opened, LeaveActionModal SHALL be closed.
   * Validates: Requirements 3.2
   */
  describe("Property 2: Modal Exclusivity", () => {
    it("should only have one modal open at a time", () => {
      fc.assert(
        fc.property(
          fc.array(fc.constantFrom(...modalTypes), {
            minLength: 1,
            maxLength: 10,
          }),
          (modalSequence) => {
            const { result } = renderHook(() => useModalManager());

            for (const modalType of modalSequence) {
              act(() => {
                result.current.openModal(modalType);
              });

              // Count how many modals are open
              const openCount = Object.values(result.current.openModals).filter(
                Boolean
              ).length;

              // Only one modal should be open
              expect(openCount).toBe(1);

              // The opened modal should be the one we just opened
              expect(result.current.openModals[modalType]).toBe(true);
            }
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should close leaveAction when novel is opened", () => {
      const { result } = renderHook(() => useModalManager());

      // Open leaveAction first
      act(() => {
        result.current.openModal("leaveAction");
      });
      expect(result.current.openModals.leaveAction).toBe(true);

      // Open novel
      act(() => {
        result.current.openModal("novel");
      });

      // leaveAction should be closed, novel should be open
      expect(result.current.openModals.leaveAction).toBe(false);
      expect(result.current.openModals.novel).toBe(true);
    });
  });

  /**
   * Property 3: isAnyModalOpen Consistency
   * For any modal state, isAnyModalOpen SHALL be true if and only if at least one modal is open.
   * Validates: Requirements 3.3
   */
  describe("Property 3: isAnyModalOpen Consistency", () => {
    it("should correctly reflect if any modal is open", () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.record({
              action: fc.constantFrom("open", "close", "closeAll"),
              modal: fc.constantFrom(...modalTypes),
            }),
            { minLength: 0, maxLength: 20 }
          ),
          (actions) => {
            const { result } = renderHook(() => useModalManager());

            for (const { action, modal } of actions) {
              act(() => {
                if (action === "open") {
                  result.current.openModal(modal);
                } else if (action === "close") {
                  result.current.closeModal(modal);
                } else {
                  result.current.closeAllModals();
                }
              });

              // isAnyModalOpen should match whether any modal is actually open
              const actuallyAnyOpen = Object.values(
                result.current.openModals
              ).some(Boolean);
              expect(result.current.isAnyModalOpen).toBe(actuallyAnyOpen);
            }
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
