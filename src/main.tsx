import { AuthProvider } from "@/contexts/AuthContext";
import { SWRProvider } from "@/lib/swrConfig";
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <SWRProvider>
        <App />
      </SWRProvider>
    </AuthProvider>
  </React.StrictMode>
);
