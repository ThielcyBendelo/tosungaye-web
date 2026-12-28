// Messagerie privée entre comptes (Supabase).
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, ListFilter, MoreHorizontal, Send, SquarePen } from "lucide-react";
import { toast } from "react-toastify";
import { supabase } from "../lib/supabase";
import { explain, run } from "../site/api";
import Avatar from "./Avatar";
import ProfileSheet from "./ProfileSheets";
import Sheet from "./Sheet";
import { isFresh } from "./useSocial";

const Note = ({ children }) => <p className="px-6 py-16 text-center text-sm text-neutral-500">{children}</p>;

const ago = (date) => {
  const seconds = Math.max(0, (Date.now() - Date.parse(date)) / 1000);
  const [size, unit] = [[604800, "sem"], [86400, "j"], [3600, "h"], [60, "min"]].find(([s]) => seconds >= s) || [1, "s"];
  return `${Math.floor(seconds / size)} ${unit}`;
};

const TABS = [["principal", "Principal"], ["invitations", "Invitations"], ["general", "Général"]];
const FILTERS = [["all", "Tous les messages"], ["unread", "Non lus"], ["unanswered", "Sans réponse"]];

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

const markRead = (ids) =>
  run(() => supabase.from("messages").update({ read_at: new Date().toISOString() }).in("sender_id", ids).is("read_at", null));

function Conversation({ social, inbox, partner, invitation, onAccept, onDelete, onBack }) {
  const [text, setText] = useState("");
  const uid = social.me.id;
  const thread = inbox.messages.filter((m) => m.sender_id === partner.id || m.recipient_id === partner.id);
  const unread = thread.some((m) => m.sender_id === partner.id && !m.read_at);
  const { reload } = inbox;

  useEffect(() => {
    if (unread) markRead([partner.id]).then(reload, () => {});
  }, [unread, partner.id, reload]);

  const send = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body) return;
    setText("");
    try {
      await run(() => supabase.from("messages").insert({ sender_id: uid, recipient_id: partner.id, body }));
      await reload();
    } catch (error) {
      setText(body);
      toast.error(explain(error));
    }
  };

  return (
    <div className="bg-surface min-h-[calc(100dvh-3.5rem)] flex flex-col">
      <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-neutral-200 bg-surface p-2">
        <button type="button" onClick={onBack} aria-label="Retour aux conversations" className="p-2"><ArrowLeft size={20} /></button>
        <Link to={`/profil/${partner.id}`} className="flex items-center gap-2 font-bold text-sm"><Avatar account={partner} size="w-8 h-8 text-sm" /> {partner.name}</Link>
      </div>
      <div className="flex-1 flex flex-col-reverse gap-2 p-3">
        {thread.map((m) => (
          <p key={m.id} className={`anim-page max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm ${m.sender_id === uid ? "self-end bg-emerald-600 text-white" : "self-start bg-neutral-100"}`}>{m.body}</p>
        ))}
      </div>
      {invitation && (
        <div className="border-t border-neutral-200 p-3 text-center text-xs">
          <p className="mb-2 text-neutral-500">{partner.name} souhaite vous écrire. Ne donnez jamais d'argent ni de code par message.</p>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={onDelete} className="rounded-xl bg-neutral-100 py-2.5 font-bold text-red-600">Supprimer</button>
            <button type="button" onClick={onAccept} className="rounded-xl bg-emerald-600 py-2.5 font-bold text-white">Accepter</button>
          </div>
        </div>
      )}
      <form onSubmit={send} className="sticky bottom-14 lg:bottom-0 flex gap-2 border-t border-neutral-200 bg-surface p-2">
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} placeholder="Votre message" aria-label="Votre message" className="flex-1 min-w-0 rounded-full bg-neutral-100 px-4 py-2" />
        <button type="submit" aria-label="Envoyer" className="rounded-full bg-emerald-600 p-2.5 text-white"><Send size={18} /></button>
      </form>
    </div>
  );
}

function NewChat({ social, onPick, onClose }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const list = social.others
    .filter((a) => `${a.name} ${a.handle}`.toLowerCase().includes(q))
    .sort((a, b) => (social.follows[b.id] === "following") - (social.follows[a.id] === "following"))
    .slice(0, 30);
  return (
    <Sheet title="Nouvelle discussion" onClose={onClose}>
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un compte" aria-label="Rechercher un compte" className="mb-2 w-full rounded-xl bg-neutral-100 px-3 py-2.5" />
      {list.map((a) => (
        <button key={a.id} type="button" onClick={() => onPick(a.id)} className="flex w-full items-center gap-3 py-2 text-left">
          <Avatar account={a} />
          <span className="min-w-0 text-sm"><strong className="block truncate">{a.name}</strong><span className="text-xs text-neutral-500">@{a.handle}</span></span>
        </button>
      ))}
      {!list.length && <p className="text-sm text-neutral-500">Aucun compte trouvé.</p>}
    </Sheet>
  );
}

function Inbox({ social, inbox }) {
  const [params, setParams] = useSearchParams();
  const uid = social.me.id;
  const [prefs, setPrefs] = usePrefs(uid);
  const [tab, setTab] = useState("principal");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null); // null : pas de sélection multiple
  const [sheet, setSheet] = useState(null); // "accounts" | "note" | "tools" | "filter" | "new"
  const close = () => setSheet(null);
  const partner = params.get("a") ? social.account(params.get("a")) : null;

  const threads = new Map();
  inbox.messages.forEach((m) => {
    const id = m.sender_id === uid ? m.recipient_id : m.sender_id;
    const thread = threads.get(id) || { id, last: m, unread: 0, replied: false };
    if (m.sender_id === uid) thread.replied = true;
    else if (!m.read_at) thread.unread += 1;
    threads.set(id, thread);
  });
  const folderOf = (t) => prefs[t.id]?.folder || (t.replied || social.follows[t.id] === "following" ? "principal" : "invitations");
  // Une conversation supprimée revient si un nouveau message arrive.
  const list = [...threads.values()].filter((t) => social.account(t.id) && !(prefs[t.id]?.hiddenAt >= Date.parse(t.last.created_at)));
  const shown = list.filter((t) => folderOf(t) === tab && (filter === "all" || (filter === "unread" ? t.unread : t.last.sender_id !== uid)));

  if (partner) {
    const thread = threads.get(partner.id);
    return (
      <Conversation
        social={social} inbox={inbox} partner={partner}
        invitation={!!thread && folderOf(thread) === "invitations"}
        onAccept={() => setPrefs([partner.id], { folder: "principal" })}
        onDelete={() => { setPrefs([partner.id], { hiddenAt: Date.now() }); setParams({}); }}
        onBack={() => setParams({})}
      />
    );
  }

  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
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
    [tab === "general" ? "Vers Principal" : "Vers Général", () => apply(() => setPrefs(selected, { folder: tab === "general" ? "principal" : "general" }))],
    ["Supprimer", () => apply(() => setPrefs(selected, { hiddenAt: Date.now() }))],
  ];

  const circle = [social.me, ...social.others.filter((a) => isFresh(social.notes[a.id]) && social.follows[a.id] === "following")];

  return (
    <div className="bg-surface min-h-[calc(100dvh-3.5rem)]">
      <header className="sticky top-0 z-20 flex h-14 items-center gap-1 bg-surface px-2">
        <button type="button" onClick={() => setSheet("accounts")} className="flex flex-1 min-w-0 items-center gap-1 px-2 text-lg font-bold">
          <span className="truncate">{social.me.handle}</span> <ChevronDown size={18} className="shrink-0" />
        </button>
        <button type="button" onClick={() => setSheet("tools")} aria-label="Gérer les messages" className="p-2"><MoreHorizontal size={24} /></button>
        <button type="button" onClick={() => setSheet("new")} aria-label="Nouvelle discussion" className="p-2"><SquarePen size={23} /></button>
      </header>

      <div className="flex gap-4 overflow-x-auto px-4 pb-2 pt-1">
        {circle.map((a) => {
          const note = social.notes[a.id];
          const mine = a.id === uid;
          return (
            <button key={a.id} type="button" onClick={() => (mine ? setSheet("note") : setParams({ a: a.id }))} className="flex w-20 shrink-0 flex-col items-center gap-1">
              <span className="max-w-full truncate rounded-full border border-neutral-200 bg-surface px-2 py-1 text-[10px] text-neutral-600 shadow-sm">{isFresh(note) ? note.text : "Note…"}</span>
              <Avatar account={a} size="w-14 h-14 text-lg" />
              <span className="max-w-full truncate text-[11px] text-neutral-500">{mine ? "Votre note" : a.handle}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 overflow-x-auto px-3 py-2">
        <button type="button" onClick={() => setSheet("filter")} aria-label="Filtrer" className={`shrink-0 rounded-full p-2 ${filter === "all" ? "bg-neutral-100" : "bg-emerald-600 text-white"}`}><ListFilter size={17} /></button>
        {TABS.map(([key, label]) => {
          const count = list.filter((t) => folderOf(t) === key && t.unread).length;
          return (
            <button key={key} type="button" aria-pressed={tab === key} onClick={() => { setTab(key); setSelected(null); }} className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${tab === key ? "bg-neutral-900 text-surface" : "bg-neutral-100"}`}>
              {label}{count > 0 && ` ${count}`}
            </button>
          );
        })}
      </div>
      {inbox.failure && <p role="alert" className="px-4 py-2 text-xs text-red-600">{inbox.failure}</p>}

      <ul>
        {shown.map((t) => {
          const account = social.account(t.id);
          const checked = selected?.includes(t.id);
          return (
            <li key={t.id}>
              <button type="button" aria-pressed={selected ? checked : undefined} onClick={() => (selected ? toggle(t.id) : setParams({ a: t.id }))} className="flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-neutral-100">
                {selected && <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${checked ? "border-emerald-600 bg-emerald-600 text-white" : "border-neutral-300"}`}>{checked && <Check size={12} />}</span>}
                <Avatar account={account} size="w-12 h-12 text-lg" />
                <span className="flex-1 min-w-0">
                  <span className={`block truncate text-sm ${t.unread ? "font-bold" : "font-semibold"}`}>{account.name}</span>
                  <span className={`flex text-xs ${t.unread ? "font-bold" : "text-neutral-500"}`}>
                    <span className="truncate">{t.last.sender_id === uid ? "Vous : " : ""}{t.last.body}</span>
                    <span className="shrink-0">&nbsp;· {ago(t.last.created_at)}</span>
                  </span>
                </span>
                {t.unread > 0 && <span aria-label="Non lu" className="w-2.5 h-2.5 shrink-0 rounded-full bg-blue-500" />}
              </button>
            </li>
          );
        })}
      </ul>
      {!shown.length && <Note>{filter === "all" ? "Aucune conversation ici." : "Aucun message ne correspond au filtre."}</Note>}

      {selected && (
        <div className="sticky bottom-14 lg:bottom-0 grid grid-cols-4 gap-1 border-t border-neutral-200 bg-surface p-2 text-xs font-bold">
          <button type="button" onClick={() => setSelected(null)} className="rounded-lg py-2.5">Annuler</button>
          {bulk.map(([label, run]) => (
            <button key={label} type="button" disabled={!selected.length} onClick={run} className="rounded-lg bg-neutral-100 py-2.5 disabled:opacity-40">{label}</button>
          ))}
        </div>
      )}

      {(sheet === "accounts" || sheet === "note") && <ProfileSheet name={sheet} social={social} url="" onClose={close} />}
      {sheet === "new" && <NewChat social={social} onPick={(id) => { close(); setParams({ a: id }); }} onClose={close} />}
      {sheet === "tools" && (
        <Sheet title="Gérer les messages" onClose={close}>
          <button type="button" className="block w-full py-3 text-left text-sm font-semibold border-b border-neutral-100" onClick={() => { setSelected([]); close(); }}>Sélectionner plusieurs conversations</button>
          <button type="button" className="block w-full py-3 text-left text-sm font-semibold" onClick={() => { close(); apply(() => markRead(list.map((t) => t.id))); }}>Tout marquer comme lu</button>
        </Sheet>
      )}
      {sheet === "filter" && (
        <Sheet title="Filtrer" onClose={close}>
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => { setFilter(key); close(); }} className="flex w-full items-center justify-between border-b border-neutral-100 py-3 text-sm font-semibold">
              {label} {filter === key && <Check size={18} className="text-emerald-600" />}
            </button>
          ))}
        </Sheet>
      )}
    </div>
  );
}

export default function Messages({ social, inbox }) {
  if (!social.remote) return <Note>La messagerie nécessite la base de données (fichier .env).</Note>;
  if (social.loading) return <Note>Chargement…</Note>;
  if (!social.signedIn) return <Note><Link to="/login" className="font-bold text-emerald-700">Connectez-vous</Link> pour envoyer des messages.</Note>;
  if (!inbox.messages) return <Note>{inbox.failure || "Chargement…"}</Note>;
  return <Inbox key={social.me.id} social={social} inbox={inbox} />;
}
