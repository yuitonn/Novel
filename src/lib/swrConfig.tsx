/* eslint-disable react-refresh/only-export-components */
import type { ReactNode } from "react";
import { SWRConfig } from "swr";

/**
 * SWR グローバル設定
 */
function SWRProvider({ children }: { children: ReactNode }) {
  return (
    <SWRConfig
      value={{
        revalidateOnFocus: false, // フォーカス時の再検証を無効化
        revalidateOnReconnect: true, // 再接続時は再検証
        dedupingInterval: 2000, // 2秒間は重複リクエストを防止
        errorRetryCount: 3, // エラー時のリトライ回数
      }}
    >
      {children}
    </SWRConfig>
  );
}

export { SWRProvider };

// ============================================
// SWR Keys
// ============================================

export const swrKeys = {
  projects: (userId: string) => `projects-${userId}`,
  hobbits: (projectId: string) => `hobbits-${projectId}`,
  designs: (hobbitId: string) => `designs-${hobbitId}`,
  novels: (hobbitIds: string[]) => `novels-${hobbitIds.sort().join(",")}`,
};
