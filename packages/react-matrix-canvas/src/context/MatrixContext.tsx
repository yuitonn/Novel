import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { useZoneDetection } from "../hooks/useZoneDetection";
import type { GridConfig, MatrixContextValue, ZoneConfig } from "../types";

const MatrixContext = createContext<MatrixContextValue | null>(null);

interface MatrixProviderProps {
  zones: ZoneConfig[];
  grid: GridConfig | null;
  dragEndClickDelay?: number;
  children: ReactNode;
}

/**
 * MatrixProvider - MatrixContextを提供するプロバイダー
 */
export function MatrixProvider({
  zones,
  grid,
  dragEndClickDelay = 0,
  children,
}: MatrixProviderProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDraggingState] = useState(false);
  const dragEndTimeRef = useRef<number>(0);

  const { getZoneFromPosition, getDefaultPosition } = useZoneDetection({
    zones,
    grid,
  });

  // ドラッグ状態を設定（終了時にタイムスタンプを記録）
  const setIsDragging = useCallback((dragging: boolean) => {
    setIsDraggingState(dragging);
    if (!dragging) {
      dragEndTimeRef.current = Date.now();
    }
  }, []);

  const value = useMemo<MatrixContextValue>(
    () => ({
      canvasRef,
      grid,
      zones,
      getZoneFromPosition,
      getDefaultPosition,
      isDragging,
      setIsDragging,
      dragEndClickDelay,
      dragEndTimeRef,
    }),
    [
      grid,
      zones,
      getZoneFromPosition,
      getDefaultPosition,
      isDragging,
      setIsDragging,
      dragEndClickDelay,
    ]
  );

  return (
    <MatrixContext.Provider value={value}>{children}</MatrixContext.Provider>
  );
}

/**
 * useMatrixContext - MatrixContextを取得するhook
 */
export function useMatrixContext(): MatrixContextValue {
  const context = useContext(MatrixContext);
  if (!context) {
    throw new Error("useMatrixContext must be used within a MatrixProvider");
  }
  return context;
}

/**
 * useMatrixContextOptional - MatrixContextを取得するhook（オプショナル）
 * Contextがない場合はnullを返す
 */
export function useMatrixContextOptional(): MatrixContextValue | null {
  return useContext(MatrixContext);
}
