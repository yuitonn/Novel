import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useTooltip } from "./useTooltip";

describe("useTooltip", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const createMockRef = () => {
    return {
      current: {
        getBoundingClientRect: () => ({
          top: 100,
          left: 200,
          width: 20,
          height: 20,
        }),
      } as unknown as HTMLElement,
    };
  };

  it("should return showTooltip as false initially", () => {
    const elementRef = createMockRef();

    const { result } = renderHook(() =>
      useTooltip({
        elementRef,
      })
    );

    expect(result.current.showTooltip).toBe(false);
  });

  it("should provide show/hide handlers", () => {
    const elementRef = createMockRef();

    const { result } = renderHook(() =>
      useTooltip({
        elementRef,
      })
    );

    expect(typeof result.current.handleShowTooltip).toBe("function");
    expect(typeof result.current.handleHideTooltip).toBe("function");
  });

  it("should show tooltip and calculate position on handleShowTooltip", () => {
    const elementRef = createMockRef();

    const { result } = renderHook(() =>
      useTooltip({
        elementRef,
      })
    );

    act(() => {
      result.current.handleShowTooltip();
    });

    expect(result.current.showTooltip).toBe(true);
    expect(result.current.tooltipPosition).toEqual({
      top: 100, // rect.top + window.scrollY (0)
      left: 210, // rect.left + window.scrollX (0) + rect.width / 2
    });
  });

  it("should hide tooltip after delay on handleHideTooltip", () => {
    const elementRef = createMockRef();

    const { result } = renderHook(() =>
      useTooltip({
        elementRef,
        hideDelay: 200,
      })
    );

    // Show tooltip
    act(() => {
      result.current.handleShowTooltip();
    });
    expect(result.current.showTooltip).toBe(true);

    // Start hiding
    act(() => {
      result.current.handleHideTooltip();
    });

    // Should still be visible
    expect(result.current.showTooltip).toBe(true);

    // Advance timer
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // Now should be hidden
    expect(result.current.showTooltip).toBe(false);
  });

  it("should cancel hide timer when showing again", () => {
    const elementRef = createMockRef();

    const { result } = renderHook(() =>
      useTooltip({
        elementRef,
        hideDelay: 200,
      })
    );

    // Show tooltip
    act(() => {
      result.current.handleShowTooltip();
    });

    // Start hiding
    act(() => {
      result.current.handleHideTooltip();
    });

    // Show again before timer fires
    act(() => {
      vi.advanceTimersByTime(100);
      result.current.handleShowTooltip();
    });

    // Advance past original hide time
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // Should still be visible
    expect(result.current.showTooltip).toBe(true);
  });

  it("should cleanup timeout on unmount", () => {
    const elementRef = createMockRef();
    const clearTimeoutSpy = vi.spyOn(global, "clearTimeout");

    const { result, unmount } = renderHook(() =>
      useTooltip({
        elementRef,
        hideDelay: 200,
      })
    );

    // Show and start hiding
    act(() => {
      result.current.handleShowTooltip();
      result.current.handleHideTooltip();
    });

    // Unmount before timer fires
    unmount();

    // clearTimeout should have been called
    expect(clearTimeoutSpy).toHaveBeenCalled();

    clearTimeoutSpy.mockRestore();
  });
});
