// Vrai sur grand écran (1024 px et plus, comme « lg » de Tailwind).
import { useSyncExternalStore } from "react";

const query = "(min-width: 1024px)";
const watch = (listener) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
};

export default function useDesktop() {
  return useSyncExternalStore(watch, () => window.matchMedia(query).matches);
}
