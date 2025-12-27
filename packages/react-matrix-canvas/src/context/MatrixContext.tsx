import type { ReactNode } from "react";
import { createContext, useContext, useMemo, useRef } from "react";
import { useZoneDetection } from "../hooks/useZoneDetection";
import type { GridConfig, MatrixContextValue, ZoneConfig } from "../types";

const MatrixContext = createContext<MatrixContextValue | null>(null);

interface MatrixProviderProps {
  zones: ZoneConfig[];
  grid: GridConfig | null;
  children: ReactNode;
}

/**
 * MatrixProvider - MatrixContextを提供するプロバイダー
 */
export function MatrixProvider({ zones, grid, children }: MatrixProviderProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const { getZoneFromPosition, getDefaultPosition } = useZoneDetection({
    zones,
    grid,
  });

  const value = useMemo<MatrixContextValue>(
    () => ({
      canvasRef,
      grid,
      zones,
      getZoneFromPosition,
      getDefaultPosition,
    }),
    [grid, zones, getZoneFromPosition, getDefaultPosition]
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
