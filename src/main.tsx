import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SWRProvider } from "@/lib/swrConfig";
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/globals.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <SWRProvider>
          <App />
        </SWRProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
