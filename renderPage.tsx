import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import "./css/tailwind.css";

export function renderPage(Page: ComponentType) {
  const root = document.getElementById("root");
  if (!root) throw new Error("Missing #root element");
  createRoot(root).render(
    <StrictMode>
      <Page />
    </StrictMode>
  );
}
