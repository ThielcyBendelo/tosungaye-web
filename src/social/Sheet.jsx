import { useEffect } from "react";
import { X } from "lucide-react";

// Panneau qui monte du bas sur mobile, fenêtre centrée sur grand écran.
export default function Sheet({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="anim-overlay fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="anim-sheet w-full sm:max-w-md max-h-[85dvh] flex flex-col bg-surface rounded-t-3xl sm:rounded-3xl"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200">
          <h2 className="font-bold text-sm">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className="p-2 -mr-2">
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  );
}
