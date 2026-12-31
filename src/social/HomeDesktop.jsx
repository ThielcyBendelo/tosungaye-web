// Accueil sur grand écran : barre du haut, puis une rangée de publications par catégorie.
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Heart, Plus, Search } from "lucide-react";
import { CATEGORIES } from "../site/api";
import Loader from "../site/Loader";
import Avatar from "./Avatar";
import FollowButton from "./FollowButton";
import PostCard from "./PostCard";
import Stories from "./Stories";
import Welcome from "./Welcome";

const anchor = (category) => `rangee-${category.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-")}`;
const round = "rounded-full border border-neutral-200 bg-surface p-2 hover:bg-neutral-100";

function Row({ title, id, count, children }) {
  const list = useRef(null);
  const slide = (step) => list.current.scrollBy({ left: step * list.current.clientWidth * 0.85, behavior: "smooth" });
  return (
    <section id={id} aria-label={title} className="scroll-mt-20 pt-6">
      <div className="mb-3 flex items-center gap-2 px-6">
        <h2 className="text-lg font-bold">{title}</h2>
        <span className="mr-auto text-xs text-neutral-500">{count}</span>
        <button type="button" onClick={() => slide(-1)} aria-label={`${title} : précédent`} className={round}><ChevronLeft size={18} /></button>
        <button type="button" onClick={() => slide(1)} aria-label={`${title} : suivant`} className={round}><ChevronRight size={18} /></button>
      </div>
      <div ref={list} className="flex snap-x gap-4 overflow-x-auto scroll-px-6 px-6 pb-3">{children}</div>
    </section>
  );
}

export default function HomeDesktop({ social, posts, onSupport, filters, filter, onFilter, onCreate, onNotifications, empty }) {
  const visible = posts.filter((p) => !social.hidden[p.id] && social.canSee(p.authorId));
  const byCategory = new Map();
  visible.forEach((p) => {
    const category = p.campaign.category || "Autres";
    byCategory.set(category, [...(byCategory.get(category) || []), p]);
  });
  // Les catégories connues d'abord, dans leur ordre habituel.
  const rank = (c) => (CATEGORIES.includes(c) ? CATEGORIES.indexOf(c) : CATEGORIES.length);
  const categories = [...byCategory.keys()].sort((a, b) => rank(a) - rank(b));
  const suggestions = social.others.filter((a) => !social.follows[a.id]).slice(0, 12);

  return (
    <div className="pb-8">
      <nav aria-label="Accueil" className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-neutral-200 bg-surface px-6">
        {Object.entries(filters).map(([key, label]) => (
          <button key={key} type="button" onClick={() => onFilter(key)} aria-pressed={filter === key} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${filter === key ? "bg-neutral-900 text-surface" : "border border-neutral-200"}`}>{label}</button>
        ))}
        <span className="mx-1 h-6 w-px shrink-0 bg-neutral-200" />
        <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {categories.map((c) => (
            <button key={c} type="button" onClick={() => document.getElementById(anchor(c))?.scrollIntoView({ behavior: "smooth" })} className="shrink-0 rounded-full px-3 py-2 text-sm font-semibold text-neutral-600 hover:bg-neutral-100">{c}</button>
          ))}
        </div>
        <Link to="/explorer" aria-label="Rechercher" className={round}><Search size={20} /></Link>
        <button type="button" onClick={onNotifications} aria-label="Notifications" className={`relative ${round}`}>
          <Heart size={20} />
          {!social.seenNotifs && <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500" />}
        </button>
        <button type="button" onClick={() => onCreate("menu")} className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700"><Plus size={18} /> Créer</button>
        <Link to="/profil" aria-label="Mon profil" className="shrink-0"><Avatar account={social.me} /></Link>
      </nav>

      {!social.signedIn && <Welcome />}

      <div className="px-6 pt-4"><Stories social={social} /></div>

      {social.loading ? <Loader /> : !visible.length ? <p className="px-6 py-16 text-center text-sm text-neutral-500">{empty}</p> : categories.map((c) => (
        <Row key={c} id={anchor(c)} title={c} count={`${byCategory.get(c).length} publication(s)`}>
          {byCategory.get(c).map((p) => (
            <div key={p.id} className="w-80 shrink-0 snap-start [&>article]:mb-0 [&>article]:h-full">
              <PostCard post={p} social={social} onSupport={onSupport} compact />
            </div>
          ))}
        </Row>
      ))}

      {suggestions.length > 0 && (
        <Row id="rangee-comptes" title="Comptes à découvrir" count="">
          {suggestions.map((a) => (
            <div key={a.id} className="flex w-44 shrink-0 snap-start flex-col items-center gap-2 rounded-2xl border border-neutral-200 bg-surface p-4 text-center">
              <Link to={`/profil/${a.id}`} className="flex w-full flex-col items-center gap-2">
                <Avatar account={a} size="w-16 h-16 text-xl" />
                <span className="w-full truncate text-sm font-bold">{a.name}</span>
              </Link>
              <FollowButton id={a.id} social={social} />
            </div>
          ))}
        </Row>
      )}
    </div>
  );
}
