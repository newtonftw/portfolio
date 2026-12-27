import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import EatInPage from "./EatInPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <EatInPage />
  </StrictMode>
);
