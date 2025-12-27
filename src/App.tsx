import { Toaster } from "sonner";
import { AppRouter } from "./router";

/**
 * App - アプリケーションのルートコンポーネント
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
