import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import TokiMokiPage from "./TokiMokiPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TokiMokiPage />
  </StrictMode>
);
