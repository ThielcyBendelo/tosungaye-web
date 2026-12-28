import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AtSign, ChevronDown, Contact, Grid3x3, Link as LinkIcon, Lock, Menu, Plus, ShieldCheck, SquarePlay, X } from "lucide-react";
import Avatar from "./Avatar";
import FollowButton from "./FollowButton";
import Grid from "./Grid";
import PostCard from "./PostCard";
import ProfileSheet from "./ProfileSheets";
import Sheet from "./Sheet";
import { isFresh } from "./useSocial";

const grey = "min-h-9 px-3 rounded-xl bg-neutral-100 text-xs font-bold";
const host = (url) => new URL(url).host.replace(/^www\./, "");

export default function Profile({ social, onSupport, onCreate }) {
  const { accountId } = useParams();
  const [tab, setTab] = useState("grid");
  const [sheet, setSheet] = useState(null);
  const [opened, setOpened] = useState(null); // publication

  const account = accountId ? social.account(accountId) : social.me;
  if (social.loading) return <p className="py-16 text-center text-sm text-neutral-500">Chargement...</p>;
  if (!accountId && !social.signedIn) {
    return (
      <div className="py-16 text-center text-sm">
        <Link to="/login" className="font-bold text-emerald-700">Connectez-vous</Link> ou <Link to="/register" className="font-bold text-emerald-700">créez un compte</Link>.
        <button type="button" onClick={() => setSheet("accounts")} className="mx-auto mt-4 block rounded-xl bg-neutral-100 px-4 py-2.5 text-xs font-bold">Comptes enregistrés sur cet appareil</button>
        {sheet && <ProfileSheet name={sheet} social={social} url="" onClose={() => setSheet(null)} />}
      </div>
    );
  }
  if (!account) return <p className="py-16 text-center text-sm text-neutral-500">Ce compte n'existe pas.</p>;

  const mine = account.id === social.me.id;
  const visible = social.canSee(account.id);
  const all = social.posts.filter((p) => !social.hidden[p.id] && social.canSee(p.authorId));
  const own = all.filter((p) => p.authorId === account.id);
  const tabs = {
    grid: [own, "Aucune publication pour le moment."],
    videos: [own.filter((p) => p.media.type === "video"), "Aucune vidéo."],
    tagged: [all.filter((p) => p.caption.toLowerCase().split(/\s+/).includes(`@${account.handle.toLowerCase()}`)), "Aucune publication où ce compte est identifié."],
    saved: [all.filter((p) => social.saved[p.id]), "Rien d'enregistré."],
    reposts: [all.filter((p) => social.reposted[p.id]), "Aucune republication."],
  };
  const [list, empty] = tabs[mine || tab === "videos" || tab === "tagged" ? tab : "grid"];

  const note = social.notes[account.id];
  const { followers, following } = social.followCounts(account.id);
  const suggestions = social.others.filter((a) => a.id !== account.id && !social.follows[a.id] && !social.dismissed[a.id]);

  return (
    <div className="bg-surface lg:rounded-2xl lg:border border-neutral-200">
      <div className="flex items-center gap-1 px-2 h-12 border-b border-neutral-200">
        {mine && (
          <button type="button" onClick={() => onCreate("menu")} aria-label="Créer" className="p-2"><Plus size={24} /></button>
        )}
        <button type="button" disabled={!mine} onClick={() => setSheet("accounts")} className="flex-1 flex items-center justify-center gap-1 font-bold text-sm min-w-0">
          {account.isPrivate && <Lock size={13} />}
          <span className="truncate">{account.handle}</span>
          {mine && <ChevronDown size={16} />}
          {mine && !social.seenNotifs && <span className="w-2 h-2 rounded-full bg-red-500" />}
        </button>
        {mine && (
          <>
            <button type="button" onClick={() => setSheet("updates")} aria-label="Nouvelles" className="p-2"><AtSign size={22} /></button>
            <button type="button" onClick={() => setSheet("settings")} aria-label="Paramètres et activité" className="p-2"><Menu size={24} /></button>
          </>
        )}
      </div>

      <div className="px-4 pt-8 flex items-center gap-5 sm:gap-10">
        <div className="relative shrink-0">
          {(mine || isFresh(note)) && (
            <button type="button" disabled={!mine} onClick={() => setSheet("note")} className="absolute -top-6 left-0 max-w-32 truncate bg-surface border border-neutral-200 shadow rounded-full px-2.5 py-1 text-[11px] text-neutral-600">
              {isFresh(note) ? note.text : "Note..."}
            </button>
          )}
          <Avatar account={account} size="w-20 h-20 sm:w-32 sm:h-32 text-3xl" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="flex items-center gap-1 font-bold text-sm sm:text-xl">
            {account.name} {account.verified && <ShieldCheck size={16} className="text-emerald-600" />}
          </h1>
          <dl className="mt-2 flex gap-5 sm:gap-10">
            {[[own.length, "publications"], [followers, "abonnés"], [following, "suivi(e)s"]].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-bold leading-tight">{value}</dd>
                <dd aria-hidden="true" className="text-xs text-neutral-600">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="px-4 py-3 text-sm space-y-1">
        <p className="text-neutral-500 text-xs">{account.category || (account.type === "organisation" ? "Organisation" : "Particulier")} · {account.city}</p>
        {account.bio && <p className="whitespace-pre-line">{account.bio}</p>}
        <div className="flex flex-wrap items-center gap-2">
          {account.website && (
            <a href={account.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-emerald-700 font-semibold text-xs"><LinkIcon size={13} /> {host(account.website)}</a>
          )}
          {account.facebook && (
            <a href={account.facebook} target="_blank" rel="noopener noreferrer" className="bg-neutral-100 rounded-full px-3 py-1 text-xs font-bold">Facebook</a>
          )}
          {mine && <button type="button" onClick={() => setSheet("edit")} className="bg-neutral-100 rounded-full px-3 py-1 text-xs font-bold">+ Ajouter</button>}
        </div>
      </div>

      <div className="px-4 space-y-2">
        {mine ? (
          <>
            <button type="button" onClick={() => setSheet("dashboard")} className="w-full text-left rounded-xl bg-neutral-100 px-3 py-2">
              <span className="block text-sm font-bold">Votre tableau de bord</span>
              <span className="text-xs text-neutral-500">Statistiques et montants collectés</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setSheet("edit")} className={grey}>Modifier le profil</button>
              <button type="button" onClick={() => setSheet("share")} className={grey}>Partager le profil</button>
            </div>
          </>
        ) : (
          <div className={`grid gap-2 ${social.remote ? "grid-cols-3" : "grid-cols-2"}`}>
            {social.isMine(account.id) ? <Link to="/profil" onClick={() => social.switchAccount(account.id)} className={`${grey} flex items-center justify-center`}>Utiliser ce compte</Link> : <FollowButton id={account.id} social={social} />}
            {social.remote && <Link to={`/messages?a=${account.id}`} className={`${grey} flex items-center justify-center`}>Message</Link>}
            <button type="button" onClick={() => setSheet("share")} className={grey}>Partager le profil</button>
          </div>
        )}
      </div>

      {mine && suggestions.length > 0 && (
        <section className="pt-4">
          <h2 className="px-4 text-sm font-bold mb-2">Contacts à découvrir</h2>
          <div className="flex gap-2 overflow-x-auto px-4 pb-1">
            {suggestions.map((a) => (
              <div key={a.id} className="relative shrink-0 w-36 border border-neutral-200 rounded-2xl p-3 flex flex-col items-center text-center gap-2">
                <button type="button" onClick={() => social.patch("dismissed", a.id, true)} aria-label={`Masquer ${a.name}`} className="absolute top-1 right-1 p-1.5 text-neutral-500"><X size={14} /></button>
                <Link to={`/profil/${a.id}`} className="flex flex-col items-center gap-1 w-full">
                  <Avatar account={a} size="w-16 h-16 text-xl" />
                  <span className="w-full truncate text-xs font-bold">{a.name}</span>
                  <span className="text-[11px] text-neutral-500">{a.city}</span>
                </Link>
                <FollowButton id={a.id} social={social} className="w-full" />
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="flex mt-4 border-b border-neutral-200">
        {[["grid", Grid3x3, "Publications"], ["videos", SquarePlay, "Vidéos"], ["tagged", Contact, "Identifications"]].map(([key, icon, label]) => {
          const Icon = icon;
          return (
            <button key={key} type="button" onClick={() => setTab(key)} aria-label={label} aria-pressed={tab === key} className={`flex-1 flex justify-center py-3 ${tab === key ? "border-b-2 border-neutral-900" : "text-neutral-400"}`}>
              <Icon size={22} />
            </button>
          );
        })}
      </div>
      {mine && (tab === "saved" || tab === "reposts") && <p className="px-4 py-2 text-xs font-bold text-neutral-500">{tab === "saved" ? "Contenu enregistré" : "Mes republications"}</p>}

      {visible ? (
        <Grid posts={list} onOpen={setOpened} onSupport={onSupport} empty={empty} />
      ) : (
        <p className="px-6 py-16 text-center text-sm text-neutral-500">Ce compte est privé. Ses publications sont visibles après acceptation de votre demande.</p>
      )}

      {sheet && (
        <ProfileSheet
          name={sheet}
          social={social}
          url={`${window.location.origin}/profil/${account.id}`}
          onClose={() => setSheet(null)}
          onView={(view) => { setTab(view); setSheet(null); }}
        />
      )}
      {opened && (
        <Sheet title="Publication" onClose={() => setOpened(null)}>
          <PostCard post={opened} social={social} onSupport={(campaign) => { setOpened(null); onSupport(campaign); }} />
        </Sheet>
      )}
    </div>
  );
}
