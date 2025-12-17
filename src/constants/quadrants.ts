import type { QuadrantType } from "../types";

export const QUADRANTS = {
  design: {
    id: "design" as QuadrantType,
    label: "Design",
    description: "緊急でない × 重要",
    color: "bg-blue-50 border-blue-200",
    hoverColor: "hover:bg-blue-100",
    textColor: "text-blue-700",
    borderColor: "border-blue-300",
    badge: "not design",
    badgeColor: "bg-red-500",
  },
  action: {
    id: "action" as QuadrantType,
    label: "Action",
    description: "緊急 × 重要",
    color: "bg-pink-50 border-pink-200",
    hoverColor: "hover:bg-pink-100",
    textColor: "text-pink-700",
    borderColor: "border-pink-300",
    badge: null,
    badgeColor: "",
  },
  hold_delete: {
    id: "hold_delete" as QuadrantType,
    label: "Hold or Delete",
    description: "緊急でない × 重要でない",
    color: "bg-gray-50 border-gray-200",
    hoverColor: "hover:bg-gray-100",
    textColor: "text-gray-700",
    borderColor: "border-gray-300",
    badge: null,
    badgeColor: "",
  },
  leave_action: {
    id: "leave_action" as QuadrantType,
    label: "Leave or Action",
    description: "緊急 × 重要でない",
    color: "bg-green-50 border-green-200",
    hoverColor: "hover:bg-green-100",
    textColor: "text-green-700",
    borderColor: "border-green-300",
    badge: "not leave",
    badgeColor: "bg-green-500",
  },
} as const;

export const QUADRANT_LAYOUT = [
  { quadrant: QUADRANTS.design, position: "top-left" },
  { quadrant: QUADRANTS.action, position: "top-right" },
  { quadrant: QUADRANTS.hold_delete, position: "bottom-left" },
  { quadrant: QUADRANTS.leave_action, position: "bottom-right" },
];
