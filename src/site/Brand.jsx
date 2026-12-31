// Logo et nom de l'application dans les barres de navigation.
export default function Brand({ compact, tagline = "hidden min-[400px]:block" }) {
  return (
    <span className="flex items-center gap-2.5 text-left">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#fff] p-0.5 shadow-sm ring-1 ring-neutral-200">
        <img src="/logo-ty.png" alt={compact ? "Tosunga Ye" : ""} width="40" height="40" className="h-full w-full object-contain" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block whitespace-nowrap text-[22px] font-extrabold tracking-tight text-neutral-900">
            Tosunga <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Ye</span>
          </span>
          <span className={`mt-1 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500 ${tagline}`}>L'entraide vérifiée</span>
        </span>
      )}
    </span>
  );
}
