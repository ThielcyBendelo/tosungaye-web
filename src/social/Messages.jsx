// Messagerie privée et groupes (Supabase).
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Check, ChevronDown, ChevronLeft, Search, Settings, SquarePen, Users, X } from "lucide-react";
import { toast } from "react-toastify";
import { explain } from "../site/api";
import Loader from "../site/Loader";
import Avatar from "./Avatar";
import ChatSettings from "./ChatSettings";
import { Direct, Group, NewChat } from "./Conversation";
import { OfflineBar, Presence } from "./ChatBits";
import { chatPrefs, markRead, preview, when } from "./chat-utils";
import ProfileSheet from "./ProfileSheets";
import { isFresh } from "./useSocial";

const Note = ({ children }) => <p className="px-6 py-16 text-center text-sm text-neutral-500">{children}</p>;
const Heading = ({ children }) => <h3 className="px-4 pb-1 pt-3 text-xs font-bold uppercase text-neutral-500">{children}</h3>;

const TABS = [["all", "Messagerie"], ["unread", "Non lus"], ["invitations", "Invitations"], ["causes", "Causes"], ["groups", "Communautés"], ["general", "Général"]];
// Une conversation « Causes » contient un lien vers une cause partagée.
const CAUSE = /\/(cagnottes|profil)\/[0-9a-z-]+/i;
const plain = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Classement propre à chaque appareil et à chaque compte : { idContact: { folder, hiddenAt } }.
const usePrefs = (uid) => {
  const key = `ty_boite_${uid}`;
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(key)) || {};
    } catch {
      return {};
    }
  };
  const [prefs, setPrefs] = useState(read);
  const update = (ids, change) => {
    const next = { ...read() };
    ids.forEach((id) => { next[id] = { ...next[id], ...change }; });
    localStorage.setItem(key, JSON.stringify(next));
    setPrefs(next);
  };
  return [prefs, update];
};

function Row({ avatar, name, preview, date, unread, seen, checked, onClick }) {
  return (
    <li>
      <button type="button" aria-pressed={checked} onClick={onClick} className="flex w-full items-center gap-2 py-2.5 pl-1.5 pr-3 text-left hover:bg-neutral-100">
        {checked === undefined
          ? <span aria-label={unread ? "Non lu" : undefined} className={`h-2.5 w-2.5 shrink-0 rounded-full ${unread ? "bg-blue-500" : ""}`} />
          : <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${checked ? "border-emerald-600 bg-emerald-600 text-white" : "border-neutral-300"}`}>{checked && <Check size={12} />}</span>}
        {avatar}
        <span className="min-w-0 flex-1 pl-1">
          <span className="flex items-baseline gap-2">
            <span className={`flex-1 truncate text-sm ${unread ? "font-extrabold" : "font-semibold"}`}>{name}</span>
            <span className={`shrink-0 text-[11px] ${unread ? "font-bold" : "text-neutral-500"}`}>{date}</span>
          </span>
          <span className="flex items-center gap-2">
            <span className={`flex-1 truncate text-xs ${unread ? "font-bold" : "text-neutral-500"}`}>{preview}</span>
            {seen && <span title={`Vu par ${seen.name}`}><Avatar account={seen} size="w-4 h-4 text-[9px]" /></span>}
          </span>
        </span>
      </button>
    </li>
  );
}

const GroupIcon = () => <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><Users size={22} /></span>;

function Inbox({ social, inbox }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const uid = social.me.id;
  const [prefs, setPrefs] = usePrefs(uid);
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null); // null : pas de sélection multiple
  const [sheet, setSheet] = useState(null); // "accounts" | "note" | "settings" | "new"
  const close = () => setSheet(null);
  const openChat = (id) => setParams({ a: id });
  const openGroup = (id) => setParams({ g: id });
  const back = () => setParams({});
  const partner = params.get("a") ? social.account(params.get("a")) : null;
  const group = inbox.groups?.find((g) => g.id === params.get("g"));

  const threads = new Map();
  inbox.messages.forEach((m) => {
    const id = m.sender_id === uid ? m.recipient_id : m.sender_id;
    const thread = threads.get(id) || { id, last: m, unread: 0, replied: false, cause: false };
    if (m.sender_id === uid) thread.replied = true;
    else if (!m.read_at) thread.unread += 1;
    if (CAUSE.test(m.body)) thread.cause = true;
    threads.set(id, thread);
  });
  const folderOf = (t) => prefs[t.id]?.folder || (t.replied || social.follows[t.id] === "following" ? "principal" : "invitations");
  // Une conversation supprimée revient si un nouveau message arrive.
  const list = [...threads.values()].filter((t) => social.account(t.id) && !(prefs[t.id]?.hiddenAt >= Date.parse(t.last.created_at)));

  if (group) return <Group social={social} inbox={inbox} group={group} onBack={back} />;
  if (partner) {
    const thread = threads.get(partner.id);
    return (
      <Direct
        key={partner.id}
        social={social} inbox={inbox} partner={partner}
        invitation={!!thread && folderOf(thread) === "invitations"}
        onAccept={() => setPrefs([partner.id], { folder: "principal" })}
        onDelete={() => { setPrefs([partner.id], { hiddenAt: Date.now() }); back(); }}
        onBack={back}
      />
    );
  }

  const direct = list.map((t) => ({ ...t, key: t.id, at: Date.parse(t.last.created_at), folder: folderOf(t) }));
  const groups = (inbox.groups || []).map((g) => ({ key: g.id, at: Date.parse(g.last_at), group: g, unread: Number(g.unread) }));
  const shown = [...direct, ...groups]
    .filter((t) => {
      if (tab === "groups") return !!t.group;
      if (tab === "unread") return t.unread > 0;
      if (tab === "causes") return !t.group && t.cause;
      if (tab === "invitations" || tab === "general") return t.folder === tab;
      return t.group || t.folder === "principal";
    })
    .sort((a, b) => b.at - a.at);
  const count = (key) => (key === "invitations" ? direct.filter((t) => t.folder === key && t.unread).length : key === "unread" ? [...direct, ...groups].filter((t) => t.unread).length : 0);

  const q = plain(query.trim());
  const found = q && {
    accounts: social.others.filter((a) => plain(`${a.name} ${a.handle}`).includes(q)).slice(0, 8),
    groups: groups.filter((t) => plain(t.group.name).includes(q)),
    messages: inbox.messages.filter((m) => plain(m.body).includes(q) && social.account(m.sender_id === uid ? m.recipient_id : m.sender_id)).slice(0, 15),
  };

  const nicknames = chatPrefs(uid);
  const groupRow = (t) => (
    <Row key={t.key} avatar={<GroupIcon />} name={t.group.name} unread={t.unread > 0} date={when(t.at)}
      preview={t.group.last_body ? `${t.group.last_sender === uid ? "Vous" : social.account(t.group.last_sender)?.handle || "compte"} : ${t.group.last_body}` : "Nouveau groupe"}
      onClick={() => (selected ? toast.info("La sélection ne concerne pas les groupes.") : openGroup(t.key))} />
  );
  const directRow = (t) => {
    const account = social.account(t.id);
    const mine = t.last.sender_id === uid;
    const name = nicknames[t.id]?.nickname || account.name;
    return (
      <Row key={t.key} avatar={<Presence account={account} seen={inbox.presence[t.id]} />} name={name} unread={t.unread > 0} date={when(t.at)}
        preview={`${mine ? "Vous : " : ""}${preview(t.last)}`} seen={mine && t.last.read_at ? account : null}
        checked={selected ? selected.includes(t.id) : undefined}
        onClick={() => (selected ? setSelected((s) => (s.includes(t.id) ? s.filter((x) => x !== t.id) : [...s, t.id])) : openChat(t.id))} />
    );
  };

  const apply = async (action) => {
    try {
      await action();
      await inbox.reload();
    } catch (error) {
      toast.error(explain(error));
    }
    setSelected(null);
  };
  const bulk = [
    ["Marquer lu", () => apply(() => markRead(selected))],
    [tab === "general" ? "Vers Messagerie" : "Vers Général", () => apply(() => setPrefs(selected, { folder: tab === "general" ? "principal" : "general" }))],
    ["Supprimer", () => apply(() => setPrefs(selected, { hiddenAt: Date.now() }))],
  ];

  // Ami(e)s en ligne ou récents, puis comptes suivis qui ont une note.
  const circle = social.others
    .filter((a) => inbox.presence[a.id] || (isFresh(social.notes[a.id]) && social.follows[a.id] === "following"))
    .sort((a, b) => (inbox.presence[b.id]?.at || 0) - (inbox.presence[a.id]?.at || 0))
    .slice(0, 20);

  return (
    <div className="bg-surface min-h-[calc(100dvh-3.5rem)] lg:min-h-dvh flex flex-col">
      <header className="sticky top-0 z-20 flex h-16 items-center gap-1 bg-surface px-1">
        <button type="button" onClick={() => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"))} aria-label="Retour" className="p-2"><ChevronLeft size={26} /></button>
        <div className="min-w-0 flex-1 leading-tight">
          <h1 className="text-xl font-extrabold">Discussions</h1>
          <button type="button" onClick={() => setSheet("accounts")} className="flex max-w-full items-center gap-1 text-xs text-neutral-500">
            <span className="truncate">{social.me.handle}</span> <ChevronDown size={13} className="shrink-0" />
          </button>
        </div>
        <button type="button" onClick={() => setSheet("settings")} aria-label="Réglages de la messagerie" className="rounded-full bg-neutral-100 p-2.5"><Settings size={20} /></button>
        <button type="button" onClick={() => setSheet("new")} aria-label="Nouveau message" className="mr-2 rounded-full bg-neutral-100 p-2.5"><SquarePen size={20} /></button>
      </header>

      <label className="mx-3 flex items-center gap-2 rounded-full bg-neutral-100 px-4">
        <Search size={17} className="shrink-0 text-neutral-500" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher" aria-label="Rechercher dans la messagerie" className="w-full min-w-0 bg-transparent py-2.5 outline-none" />
        {query && <button type="button" onClick={() => setQuery("")} aria-label="Effacer"><X size={16} /></button>}
      </label>

      <div className="flex-1">
        {found ? (
          <>
            {found.accounts.length > 0 && <Heading>Contacts et organisations</Heading>}
            <ul>{found.accounts.map((a) => <Row key={a.id} avatar={<Presence account={a} seen={inbox.presence[a.id]} />} name={a.name} preview={`@${a.handle} · ${a.type === "organisation" ? "Organisation" : "Particulier"}`} onClick={() => openChat(a.id)} />)}</ul>
            {found.groups.length > 0 && <Heading>Groupes</Heading>}
            <ul>{found.groups.map(groupRow)}</ul>
            {found.messages.length > 0 && <Heading>Messages</Heading>}
            <ul>
              {found.messages.map((m) => {
                const account = social.account(m.sender_id === uid ? m.recipient_id : m.sender_id);
                return <Row key={m.id} avatar={<Avatar account={account} size="w-12 h-12 text-lg" />} name={account.name} preview={m.body} date={when(m.created_at)} onClick={() => openChat(account.id)} />;
              })}
            </ul>
            {!found.accounts.length && !found.groups.length && !found.messages.length && <Note>Aucun résultat.</Note>}
          </>
        ) : (
          <>
            <div className="flex items-end gap-3 overflow-x-auto px-3 py-3">
              <button type="button" onClick={() => setSheet("note")} className="flex w-[72px] shrink-0 flex-col items-center gap-1">
                <span className="line-clamp-2 max-w-full rounded-xl border border-neutral-200 bg-surface px-1.5 py-1 text-center text-[10px] leading-tight text-neutral-600 shadow-sm">{isFresh(social.notes[uid]) ? social.notes[uid].text : "Publier une note"}</span>
                <Avatar account={social.me} size="w-14 h-14 text-lg" />
                <span className="max-w-full truncate text-[11px] text-neutral-500">Votre note</span>
              </button>
              {circle.map((a) => (
                <button key={a.id} type="button" onClick={() => openChat(a.id)} className="flex w-[72px] shrink-0 flex-col items-center gap-1">
                  <span className={`line-clamp-2 max-w-full rounded-xl border px-1.5 py-1 text-center text-[10px] leading-tight ${isFresh(social.notes[a.id]) ? "border-neutral-200 bg-surface text-neutral-600 shadow-sm" : "border-transparent text-transparent"}`}>{isFresh(social.notes[a.id]) ? social.notes[a.id].text : "."}</span>
                  <Presence account={a} seen={inbox.presence[a.id]} size="w-14 h-14 text-lg" />
                  <span className="max-w-full truncate text-[11px] text-neutral-500">{a.handle}</span>
                </button>
              ))}
            </div>

            <div className="flex gap-2 overflow-x-auto px-3 pb-2">
              {TABS.map(([key, label]) => (
                <button key={key} type="button" aria-pressed={tab === key} onClick={() => { setTab(key); setSelected(null); }} className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold ${tab === key ? "bg-emerald-600 text-white" : "bg-neutral-100"}`}>
                  {label}{count(key) > 0 && ` ${count(key)}`}
                </button>
              ))}
            </div>
            {inbox.failure && <p role="alert" className="px-4 py-2 text-xs text-red-600">{inbox.failure}</p>}
            <ul>{shown.map((t) => (t.group ? groupRow(t) : directRow(t)))}</ul>
            {!shown.length && (
              <Note>{tab === "groups" ? (inbox.groups ? "Aucun groupe. Touchez le crayon pour en créer un." : "Les groupes nécessitent 009_messagerie.sql.") : tab === "causes" ? "Les conversations où une cause a été partagée apparaîtront ici." : "Aucune conversation ici."}</Note>
            )}
            {tab === "all" && !direct.length && <p className="text-center text-xs"><Link to="/explorer" className="font-bold text-emerald-700">Trouver des comptes à suivre</Link></p>}
          </>
        )}
      </div>

      <div className="sticky bottom-14 lg:bottom-0 bg-surface">
        {selected && (
          <div className="grid grid-cols-4 gap-1 border-t border-neutral-200 p-2 text-xs font-bold">
            <button type="button" onClick={() => setSelected(null)} className="rounded-lg py-2.5">Annuler</button>
            {bulk.map(([label, run]) => (
              <button key={label} type="button" disabled={!selected.length} onClick={run} className="rounded-lg bg-neutral-100 py-2.5 disabled:opacity-40">{label}</button>
            ))}
          </div>
        )}
        <OfflineBar />
      </div>

      {(sheet === "accounts" || sheet === "note") && <ProfileSheet name={sheet} social={social} url="" onClose={close} />}
      {sheet === "new" && <NewChat social={social} inbox={inbox} onPick={(id) => { close(); openChat(id); }} onGroup={(id) => { close(); openGroup(id); }} onClose={close} />}
      {sheet === "settings" && (
        <ChatSettings
          social={social} inbox={inbox} onClose={close}
          onSelect={() => { setSelected([]); close(); }}
          onReadAll={() => { close(); apply(() => markRead(list.map((t) => t.id))); }}
          onAccounts={() => setSheet("accounts")}
        />
      )}
    </div>
  );
}

export default function Messages({ social, inbox }) {
  if (!social.remote) return <Note>La messagerie nécessite la base de données (fichier .env).</Note>;
  if (social.loading) return <Loader />;
  if (!social.signedIn) return <Note><Link to="/login" className="font-bold text-emerald-700">Connectez-vous</Link> pour envoyer des messages.</Note>;
  if (!inbox.messages) return inbox.failure ? <><Note>{inbox.failure}</Note><OfflineBar /></> : <Loader />;
  return <Inbox key={social.me.id} social={social} inbox={inbox} />;
}
