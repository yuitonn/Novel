import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useDraggable } from "./useDraggable";

describe("useDraggable", () => {
  const createMockRef = () => {
    const parentElement = {
      getBoundingClientRect: () => ({
        left: 0,
        top: 0,
        width: 100,
        height: 100,
      }),
    };
    return {
      current: {
        parentElement,
      } as unknown as HTMLElement,
    };
  };

  it("should return isDragging as false initially", () => {
    const elementRef = createMockRef();
    const onPositionChange = vi.fn();

    const { result } = renderHook(() =>
      useDraggable({
        elementRef,
        onPositionChange,
        currentArea: "design",
      })
    );

    expect(result.current.isDragging).toBe(false);
  });

  it("should provide handleMouseDown function", () => {
    const elementRef = createMockRef();
    const onPositionChange = vi.fn();

    const { result } = renderHook(() =>
      useDraggable({
        elementRef,
        onPositionChange,
        currentArea: "design",
      })
    );

    expect(typeof result.current.handleMouseDown).toBe("function");
  });

  it("should set isDragging to true on mousedown", () => {
    const elementRef = createMockRef();
    const onPositionChange = vi.fn();

    const { result } = renderHook(() =>
      useDraggable({
        elementRef,
        onPositionChange,
        currentArea: "design",
      })
    );

    act(() => {
      const mockEvent = {
        stopPropagation: vi.fn(),
      } as unknown as React.MouseEvent;
      result.current.handleMouseDown(mockEvent);
    });

    expect(result.current.isDragging).toBe(true);
  });

  it("should call onDragEnd when mouse is released", () => {
    const elementRef = createMockRef();
    const onPositionChange = vi.fn();
    const onDragEnd = vi.fn();

    const { result } = renderHook(() =>
      useDraggable({
        elementRef,
        onPositionChange,
        onDragEnd,
        currentArea: "design",
      })
    );

    // Start dragging
    act(() => {
      const mockEvent = {
        stopPropagation: vi.fn(),
      } as unknown as React.MouseEvent;
      result.current.handleMouseDown(mockEvent);
    });

    expect(result.current.isDragging).toBe(true);

    // Release mouse
    act(() => {
      document.dispatchEvent(new MouseEvent("mouseup"));
    });

    expect(result.current.isDragging).toBe(false);
    expect(onDragEnd).toHaveBeenCalledTimes(1);
  });

  it("should call onPositionChange during drag", () => {
    const elementRef = createMockRef();
    const onPositionChange = vi.fn();

    const { result } = renderHook(() =>
      useDraggable({
        elementRef,
        onPositionChange,
        currentArea: "design",
      })
    );

    // Start dragging
    act(() => {
      const mockEvent = {
        stopPropagation: vi.fn(),
      } as unknown as React.MouseEvent;
      result.current.handleMouseDown(mockEvent);
    });

    // Move mouse
    act(() => {
      document.dispatchEvent(
        new MouseEvent("mousemove", {
          clientX: 75,
          clientY: 25,
        })
      );
    });

    expect(onPositionChange).toHaveBeenCalledWith({ x: 75, y: 25 }, "action");
  });
});
