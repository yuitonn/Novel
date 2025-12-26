import { Toaster } from "sonner";
import { AppRouter } from "./router";

/**
 * App - アプリケーションのルートコンポーネント
 * React Router v7によるURLベースのナビゲーションを使用
 * Requirements: 1.1, 1.3
 */
export default function App() {
  return (
    <>
      <AppRouter />
      <Toaster
        position="top-center"
        richColors
        toastOptions={{
          style: {
            borderRadius: "8px",
          },
        }}
      />
    </>
  );
}
