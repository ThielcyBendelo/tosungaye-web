// Image entière, jamais coupée : une copie floutée remplit le reste du cadre.
export default function Photo({ src, alt = "", className = "h-full w-full" }) {
  return (
    <span className={`relative block overflow-hidden bg-neutral-900 ${className}`}>
      <img src={src} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
      <img src={src} alt={alt} loading="lazy" className="relative h-full w-full object-contain" />
    </span>
  );
}
