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

// L'écran d'ouverture reste au moins 1,2 seconde, puis s'efface.
const splash = document.getElementById("splash");
setTimeout(() => {
  splash?.classList.add("fin");
  setTimeout(() => splash?.remove(), 450);
}, Math.max(0, 1200 - performance.now()));
