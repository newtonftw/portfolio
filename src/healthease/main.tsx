import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import HealthEasePage from "./HealthEasePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HealthEasePage />
  </StrictMode>
);
