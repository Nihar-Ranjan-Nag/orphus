import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import "./index.css";

const rootElement =
  document.getElementById("root");

if (!rootElement) {
  throw new Error(
    'Root element with id "root" was not found.'
  );
}

// Restore the app's base tags before the router takes ownership of page metadata.
const baseHead = document.querySelector<HTMLTemplateElement>("#adfw-base-head");
if (baseHead) {
  document.head.querySelectorAll("[data-adfw-head]").forEach((tag) => tag.remove());
  document.head.append(baseHead.content);
  baseHead.remove();
}

createRoot(rootElement).render(
  <App />
);