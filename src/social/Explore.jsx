// Recherche et découverte.
import { useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Lock, Search, X } from "lucide-react";
import Avatar from "./Avatar";
import FollowButton from "./FollowButton";
import Grid from "./Grid";
import PostCard from "./PostCard";
import Sheet from "./Sheet";

const plain = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function Explore({ social, onSupport }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [saved, setSaved] = useState(false);
  const [opened, setOpened] = useState(null);
  const q = plain(query.trim());
  const match = (...values) => plain(values.filter(Boolean).join(" ")).includes(q);

  const all = social.posts.filter((p) => !social.hidden[p.id] && social.canSee(p.authorId));
  // Mise en avant : les catégories que vous aimez ou enregistrez, puis la popularité.
  const tastes = {};
  all.forEach((p) => {
    const weight = (social.liked[p.id] ? 1 : 0) + (social.saved[p.id] ? 2 : 0);
    if (weight) tastes[p.campaign.category] = (tastes[p.campaign.category] || 0) + weight;
  });
  const score = (p) => (tastes[p.campaign.category] || 0) * 1000 + p.likes + p.reposts * 2 + (social.views[p.id] || 0) / 10;
  const categories = [...new Set(all.map((p) => p.campaign.category).filter(Boolean))];
  const results = all
    .filter((p) => (!category || p.campaign.category === category) && (!q || match(p.campaign.title, p.campaign.city, p.campaign.category, p.caption)))
    .sort((a, b) => score(b) - score(a));
  const accounts = q ? social.others.filter((a) => match(a.name, a.handle, a.city)) : [];
  const chip = (active) => `shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${active ? "bg-neutral-900 text-surface" : "bg-neutral-100"}`;
  const open = (campaign) => { setOpened(null); setSaved(false); onSupport(campaign); };

  return (
    <div className="bg-surface min-h-[70dvh]">
      <div className="sticky top-0 z-20 bg-surface">
        <div className="flex items-center gap-1 p-2">
          <label className="flex flex-1 min-w-0 items-center gap-2 rounded-xl bg-neutral-100 px-3">
            <Search size={18} className="shrink-0 text-neutral-500" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Comptes, mots-clés, lieux" aria-label="Rechercher" className="w-full min-w-0 bg-transparent py-2.5 outline-none" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Effacer"><X size={16} /></button>}
          </label>
          <button type="button" onClick={() => setSaved(true)} aria-label="Publications enregistrées" className="p-2.5"><Bookmark size={24} /></button>
        </div>
        {categories.length > 1 && (
          <div className="flex gap-2 overflow-x-auto px-2 pb-2">
            <button type="button" aria-pressed={!category} onClick={() => setCategory("")} className={chip(!category)}>Pour vous</button>
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={chip(category === c)}>{c}</button>
            ))}
          </div>
        )}
      </div>

      {accounts.map((a) => (
        <div key={a.id} className="flex items-center gap-3 px-3 py-2">
          <Link to={`/profil/${a.id}`} className="flex flex-1 min-w-0 items-center gap-3 text-sm">
            <Avatar account={a} />
            <span className="min-w-0">
              <strong className="flex items-center gap-1">{a.name} {a.isPrivate && <Lock size={12} />}</strong>
              <span className="block truncate text-xs text-neutral-500">@{a.handle} · {a.city}</span>
            </span>
          </Link>
          <FollowButton id={a.id} social={social} />
        </div>
      ))}

      <Grid wide posts={results} views={social.views} onOpen={setOpened} onSupport={onSupport} empty={q || category ? "Aucune cause trouvée." : "Rien à découvrir pour le moment."} />

      {saved && (
        <Sheet title="Enregistrées" onClose={() => setSaved(false)}>
          <Grid posts={all.filter((p) => social.saved[p.id])} views={social.views} onOpen={(p) => { setSaved(false); setOpened(p); }} onSupport={open} empty="Touchez le marque-page d'une publication pour la retrouver ici." />
        </Sheet>
      )}
      {opened && (
        <Sheet title="Publication" onClose={() => setOpened(null)}>
          <PostCard post={opened} social={social} onSupport={open} />
        </Sheet>
      )}
    </div>
  );
}
