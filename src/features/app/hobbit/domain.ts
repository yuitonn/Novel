import { HOBBIT_AREAS } from "@/domain";
import type { HobbitAreaType } from "@/types";

/**
 * HobbitDotの色を取得
 */
export function getHobbitDotColor(
  area: HobbitAreaType,
  status: "active" | "completed" | "deleted" | "released"
): string {
  if (status === "released") {
    return "#9E9E9E";
  }
  return HOBBIT_AREAS[area].colors.text;
}
