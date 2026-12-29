// Mosaïque 3 colonnes : profil, Explorer et contenus enregistrés.
import { Eye, Images, Play } from "lucide-react";

const compact = new Intl.NumberFormat("fr-FR", { notation: "compact", maximumFractionDigits: 1 });

export default function Grid({ posts, onOpen, onSupport, empty, views = {}, wide }) {
  if (!posts.length) return <p className="px-6 py-16 text-center text-sm text-neutral-500">{empty}</p>;
  return (
    <div className={`grid grid-cols-3 gap-0.5 sm:gap-1 ${wide ? "lg:grid-cols-4 xl:grid-cols-5" : ""}`}>
      {posts.map((p) => (
        <div key={p.id} className="relative aspect-square bg-black">
          <button type="button" onClick={() => onOpen(p)} aria-label={p.campaign.title} className="w-full h-full">
            {p.media.type === "video" ? (
              <video src={p.media.url} muted playsInline preload="metadata" className="w-full h-full object-cover" />
            ) : (
              <img src={p.media.url} alt="" loading="lazy" className="w-full h-full object-cover" />
            )}
          </button>
          {p.media.urls?.length > 1 && (
            <span className="pointer-events-none absolute top-1 right-1 flex items-center gap-1 rounded-full bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white"><Images size={11} /> {p.media.urls.length}</span>
          )}
          {p.media.type === "video" && (
            <span className="pointer-events-none absolute top-1 right-1 flex items-center gap-1 rounded-full bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white">
              {views[p.id] ? <><Eye size={11} /> {compact.format(views[p.id])}</> : <Play size={11} />}
            </span>
          )}
          <button
            type="button"
            disabled={!p.campaign.verified}
            onClick={() => onSupport(p.campaign)}
            className="absolute bottom-1 inset-x-1 rounded-lg py-1.5 bg-emerald-600 disabled:bg-neutral-600 text-white text-[11px] font-bold"
          >
            {p.campaign.verified ? "Soutenir" : "En vérification"}
          </button>
        </div>
      ))}
    </div>
  );
}
