// Carrousel d'images d'une publication : glisser au doigt, flèches sur ordinateur.
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const arrow = "absolute top-1/2 hidden -translate-y-1/2 rounded-full bg-black/60 p-1.5 text-white sm:block";

export default function Gallery({ urls, alt }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const go = (next) => track.current.scrollTo({ left: next * track.current.clientWidth, behavior: "smooth" });

  return (
    <div className="relative h-full w-full">
      <div ref={track} onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
        {urls.map((url, i) => (
          <img key={url} src={url} alt={`${alt} (${i + 1} sur ${urls.length})`} loading="lazy" className="h-full w-full shrink-0 snap-center object-cover" />
        ))}
      </div>
      <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">{index + 1}/{urls.length}</span>
      {index > 0 && <button type="button" aria-label="Image précédente" onClick={() => go(index - 1)} className={`${arrow} left-2`}><ChevronLeft size={18} /></button>}
      {index < urls.length - 1 && <button type="button" aria-label="Image suivante" onClick={() => go(index + 1)} className={`${arrow} right-2`}><ChevronRight size={18} /></button>}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-2 flex justify-center gap-1">
        {urls.map((url, i) => <span key={url} className={`h-1.5 rounded-full transition-all ${i === index ? "w-4 bg-white" : "w-1.5 bg-white/60"}`} />)}
      </div>
    </div>
  );
}
