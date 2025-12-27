// Components
export { Marker } from "./components/Marker";
export { MatrixCanvas } from "./components/MatrixCanvas";
export { Tooltip } from "./components/Tooltip";
export { Zone } from "./components/Zone";

// Hooks
export { useDraggable } from "./hooks/useDraggable";
export { useTooltip } from "./hooks/useTooltip";
export { useZoneDetection } from "./hooks/useZoneDetection";

// Context
export {
  MatrixProvider,
  useMatrixContext,
  useMatrixContextOptional,
} from "./context/MatrixContext";

// Types
export type {
  GridConfig,
  MarkerProps,
  MatrixCanvasProps,
  MatrixContextValue,
  Position,
  TooltipProps,
  UseDraggableOptions,
  UseDraggableReturn,
  UseTooltipOptions,
  UseTooltipReturn,
  ZoneConfig,
  ZoneProps,
} from "./types";
