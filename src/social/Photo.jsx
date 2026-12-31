// Image entière, jamais coupée : une copie floutée remplit le reste du cadre.
export default function Photo({ src, alt = "", className = "h-full w-full" }) {
  return (
    <span className={`relative block overflow-hidden bg-black ${className}`}>
      <img src={src} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-125 object-cover blur-xl brightness-75 saturate-150" />
      <img src={src} alt={alt} loading="lazy" className="relative h-full w-full object-contain" />
    </span>
  );
}
