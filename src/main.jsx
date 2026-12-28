import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { applyCSPMeta } from "./utils/cspConfig";
import { initTheme } from "./site/theme";

applyCSPMeta();
initTheme();

// Retire l'ancien service worker qui gardait des fichiers périmés en cache.
navigator.serviceWorker?.getRegistrations().then((list) => list.forEach((registration) => registration.unregister()));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
