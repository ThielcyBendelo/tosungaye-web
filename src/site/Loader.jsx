// Indicateur de chargement commun : le logo entouré d'un anneau qui tourne.
export default function Loader({ label = "Chargement…", full }) {
  return (
    <div role="status" className={`flex flex-col items-center justify-center gap-3 ${full ? "anim-overlay fixed inset-0 z-[80] bg-surface/90 backdrop-blur-sm" : "py-16"}`}>
      <span className="relative flex h-16 w-16 items-center justify-center">
        <span aria-hidden="true" className="absolute inset-0 animate-spin rounded-full border-[3px] border-neutral-200 border-t-emerald-600" />
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff] p-1">
          <img src="/logo-ty.png" alt="" className="h-full w-full object-contain" />
        </span>
      </span>
      <span className="text-sm font-semibold text-neutral-500">{label}</span>
    </div>
  );
}
