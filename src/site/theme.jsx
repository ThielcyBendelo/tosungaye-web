// Thème clair, sombre ou automatique (réglage de l'appareil).
import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

const KEY = "ty_theme";
const ORDER = ["light", "dark", "auto"];
const LABELS = { light: "Thème clair", dark: "Thème sombre", auto: "Thème automatique" };
const ICONS = { light: Sun, dark: Moon, auto: Monitor };
const media = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set();

const read = () => (ORDER.includes(localStorage.getItem(KEY)) ? localStorage.getItem(KEY) : "light");
const apply = () => {
  const choice = read();
  const dark = choice === "dark" || (choice === "auto" && media.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#000000" : "#059669");
};
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// eslint-disable-next-line react-refresh/only-export-components
export const initTheme = () => {
  apply();
  media.addEventListener("change", apply);
};

export function ThemeButton({ className = "p-2 rounded-lg", showLabel }) {
  const theme = useSyncExternalStore(subscribe, read);
  const Icon = ICONS[theme];
  const next = () => {
    localStorage.setItem(KEY, ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length]);
    apply();
    listeners.forEach((listener) => listener());
  };
  return (
    <button type="button" onClick={next} className={className} aria-label={`${LABELS[theme]}. Changer de thème`} title={LABELS[theme]}>
      <Icon size={showLabel ? 24 : 20} className="inline shrink-0" />
      {showLabel && <span>{LABELS[theme]}</span>}
    </button>
  );
}
