import type { Hobbit } from "@/types";
import { useCallback } from "react";
import { getDefaultPosition } from "../domain";

/**
 * useHobbitPosition - Hobbitの位置計算ロジック
 */
export function useHobbitPosition(hobbits: Hobbit[]) {
  const getPositionForHobbit = useCallback(
    (hobbit: Hobbit, index: number) => {
      if (hobbit.position) return hobbit.position;

      const totalInArea = hobbits.filter((h) => h.area === hobbit.area).length;
      return getDefaultPosition(hobbit.area, index, totalInArea);
    },
    [hobbits]
  );

  const activeHobbits = hobbits.filter(
    (h) => h.status === "active" || h.status === "released"
  );

  return {
    activeHobbits,
    getPositionForHobbit,
  };
}
