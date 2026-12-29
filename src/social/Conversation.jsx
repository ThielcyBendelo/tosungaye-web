// Discussion à deux ou de groupe.
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock, LogOut, Phone, Trash2, Users, Video } from "lucide-react";
import { toast } from "react-toastify";
import { supabase } from "../lib/supabase";
import { explain, run } from "../site/api";
import Avatar from "./Avatar";
import Sheet from "./Sheet";
import ChatDetails from "./ChatDetails";
import Composer from "./Composer";
import { Body, Media, OfflineBar, Presence } from "./ChatBits";
import { chatPrefs, markRead, saveChatPrefs, sendFile, short, startCall, THEMES, when } from "./chat-utils";

const day = (date) => new Date(date).toDateString();
const stamp = (date) => {
  const d = new Date(date);
  const year = d.getFullYear() === new Date().getFullYear() ? undefined : "numeric";
  return `${d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year })} · ${d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`;
};
// Un à trois emojis seuls s'affichent en grand, comme des autocollants.
const STICKER = /^(?:\p{Extended_Pictographic}|\uFE0F|\u200D|\p{Emoji_Modifier}){1,8}$/u;

function Thread({ header, intro, messages, uid, account, seen, color = "bg-blue-600", footer, composer }) {
  // Les messages sont du plus récent au plus ancien ; l'affichage est inversé.
  const seenId = seen && messages.find((m) => m.sender_id === uid && m.read_at)?.id;
  const list = useRef(null);
  const atBottom = useRef(true);
  const newest = messages[0]?.id;
  const toBottom = () => window.scrollTo(0, document.documentElement.scrollHeight);

  // Un nouveau message ramène en bas.
  useEffect(() => {
    atBottom.current = true;
    toBottom();
  }, [newest]);
  // Les photos agrandissent la liste en arrivant : on suit, sauf si la personne relit plus haut.
  useEffect(() => {
    const track = () => { atBottom.current = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120; };
    const observer = new ResizeObserver(() => atBottom.current && toBottom());
    observer.observe(list.current);
    window.addEventListener("scroll", track, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", track);
    };
  }, []);
  return (
    <div className="bg-surface min-h-[calc(100dvh-3.5rem)] lg:min-h-dvh flex flex-col">
      <div className="sticky top-0 z-10 flex items-center gap-1 border-b border-neutral-200 bg-surface p-2">{header}</div>
      <div ref={list} className="flex-1 flex flex-col-reverse gap-1.5 p-3">
        {messages.map((m, i) => {
          const mine = m.sender_id === uid;
          const older = messages[i + 1];
          const gap = !older || day(older.created_at) !== day(m.created_at) || Date.parse(m.created_at) - Date.parse(older.created_at) > 3600000;
          const sticker = !m.media_path && STICKER.test(m.body);
          return (
            <Fragment key={m.id}>
              <div className={`anim-page flex max-w-[80%] lg:max-w-[60%] flex-col ${mine ? "self-end items-end" : "self-start items-start"}`}>
                {!mine && account && <span className="px-2 text-[10px] text-neutral-500">{account(m.sender_id)?.handle || "compte"}</span>}
                {m.story_reply && <span className="px-2 text-[10px] text-neutral-500">{mine ? "Vous avez répondu à sa story" : "a répondu à votre story"}</span>}
                {m.media_path && <Media path={m.media_path} type={m.media_type} />}
                {m.body && (sticker
                  ? <p title={when(m.created_at)} className="text-4xl leading-tight">{m.body}</p>
                  : <p title={when(m.created_at)} className={`whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm ${mine ? `${color} text-white` : "bg-neutral-100"}`}><Body text={m.body} /></p>)}
                {m.id === seenId && <span className="mt-0.5" title={`Vu par ${seen.name}`}><Avatar account={seen} size="w-4 h-4 text-[9px]" /></span>}
              </div>
              {gap && <p className="py-2 text-center text-[11px] font-semibold uppercase text-neutral-500">{stamp(m.created_at)}</p>}
            </Fragment>
          );
        })}
        {intro}
      </div>
      <div className="sticky bottom-14 lg:bottom-0 bg-surface">
        {footer}
        <OfflineBar />
        {composer}
      </div>
    </div>
  );
}

const Back = ({ onBack }) => <button type="button" onClick={onBack} aria-label="Retour aux conversations" className="p-2"><ArrowLeft size={20} /></button>;

export function Direct({ social, inbox, partner, invitation, onAccept, onDelete, onBack }) {
  const uid = social.me.id;
  const thread = inbox.messages.filter((m) => m.sender_id === partner.id || m.recipient_id === partner.id);
  const unread = thread.some((m) => m.sender_id === partner.id && !m.read_at);
  const { reload, rich } = inbox;
  const seen = inbox.presence[partner.id];
  const [prefs, setPrefs] = useState(() => chatPrefs(uid)[partner.id] || {});
  const [details, setDetails] = useState(false);
  const closeDetails = useCallback(() => setDetails(false), []);
  const friend = social.isFriend(partner.id);
  const blocked = inbox.blocked.includes(partner.id);
  const name = prefs.nickname || partner.name;

  useEffect(() => {
    if (unread) markRead([partner.id]).then(reload, () => {});
  }, [unread, partner.id, reload]);

  const unblock = async () => {
    try {
      await run(() => supabase.from("blocks").delete().match({ blocker_id: uid, blocked_id: partner.id }));
      await reload();
    } catch (error) {
      toast.error(explain(error));
    }
  };
  const call = (video) => {
    if (!rich) return toast.info("Appels : exécutez d'abord 010_discussion.sql dans Supabase.");
    if (!friend) return toast.info("Les appels sont réservés aux ami(e)s (deux comptes qui se suivent).");
    startCall(partner.id, video);
  };

  return (
    <>
      <Thread
        uid={uid}
        messages={thread}
        seen={partner}
        color={THEMES[prefs.theme]}
        header={
          <>
            <Back onBack={onBack} />
            <button type="button" onClick={() => setDetails(true)} aria-label={`Réglages de la discussion avec ${name}`} className="flex min-w-0 flex-1 items-center gap-2 text-left">
              <Presence account={partner} seen={seen} size="w-9 h-9 text-sm" />
              <span className="min-w-0 leading-tight">
                <strong className="block truncate text-sm">{name}</strong>
                {seen && <span className="text-[11px] text-neutral-500">{seen.online ? "En ligne" : `Vu il y a ${short(seen.at)}`}</span>}
              </span>
            </button>
            {!blocked && (
              <>
                <button type="button" onClick={() => call(false)} aria-label="Appel vocal" className="p-2 text-blue-600"><Phone size={21} /></button>
                <button type="button" onClick={() => call(true)} aria-label="Appel vidéo" className="p-2 text-blue-600"><Video size={23} /></button>
              </>
            )}
          </>
        }
        intro={
          <div className="flex flex-col items-center gap-1 pb-4 text-center">
            <Avatar account={partner} size="w-20 h-20 text-2xl" />
            <strong className="mt-1">{partner.name}</strong>
            <span className="text-xs text-neutral-500">{friend ? "Vous êtes ami(e)s sur Tosunga Ye" : `@${partner.handle} · vous ne vous suivez pas mutuellement`}</span>
            {partner.city && <span className="text-xs text-neutral-500">Habite à {partner.city}</span>}
            <Link to={`/profil/${partner.id}`} className="mt-1 rounded-lg bg-neutral-100 px-3 py-1.5 text-xs font-bold">Voir le profil</Link>
            <p className="mt-3 flex max-w-xs items-start gap-1.5 text-[11px] text-neutral-500">
              <Lock size={13} className="mt-0.5 shrink-0" />
              Connexion sécurisée et discussion réservée à vos deux comptes. Ce n'est pas un chiffrement de bout en bout : n'envoyez jamais de code PIN ni de mot de passe.
            </p>
          </div>
        }
        footer={blocked ? (
          <div className="border-t border-neutral-200 p-3 text-center text-xs">
            <p className="mb-2 text-neutral-500">Vous avez bloqué ce compte.</p>
            <button type="button" onClick={unblock} className="rounded-xl bg-neutral-100 px-5 py-2.5 font-bold">Débloquer</button>
          </div>
        ) : invitation && (
          <div className="border-t border-neutral-200 p-3 text-center text-xs">
            <p className="mb-2 text-neutral-500">{partner.name} souhaite vous écrire. Ne donnez jamais d'argent ni de code par message.</p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={onDelete} className="rounded-xl bg-neutral-100 py-2.5 font-bold text-red-600">Supprimer</button>
              <button type="button" onClick={onAccept} className="rounded-xl bg-emerald-600 py-2.5 font-bold text-white">Accepter</button>
            </div>
          </div>
        )}
        composer={!blocked && (
          <Composer
            media={rich}
            onText={async (body) => {
              await run(() => supabase.from("messages").insert({ sender_id: uid, recipient_id: partner.id, body }));
              await reload();
            }}
            onFile={async (file) => {
              await sendFile(uid, partner.id, file);
              await reload();
            }}
          />
        )}
      />
      {details && (
        <ChatDetails
          social={social} inbox={inbox} partner={partner} thread={thread} prefs={prefs}
          onPrefs={(change) => setPrefs(saveChatPrefs(uid, partner.id, change))}
          onDelete={onDelete} onClose={closeDetails}
        />
      )}
    </>
  );
}

export function Group({ social, inbox, group, onBack }) {
  const uid = social.me.id;
  const [messages, setMessages] = useState([]);
  const owner = group.owner_id === uid;
  const { reload } = inbox;

  const load = useCallback(async () => {
    try {
      setMessages(await run(() => supabase.from("group_messages").select("id,sender_id,body,created_at").eq("group_id", group.id).order("created_at", { ascending: false }).limit(200)));
    } catch (error) {
      toast.error(explain(error), { toastId: "groupe" });
    }
  }, [group.id]);

  useEffect(() => {
    load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, [load]);

  useEffect(() => {
    if (Number(group.unread)) run(() => supabase.rpc("mark_group_read", { gid: group.id })).then(reload, () => {});
  }, [group.id, group.unread, reload]);

  const leave = async () => {
    if (!window.confirm(owner ? "Supprimer ce groupe pour tout le monde ?" : "Quitter ce groupe ?")) return;
    try {
      await run(() => owner
        ? supabase.from("chat_groups").delete().eq("id", group.id)
        : supabase.from("group_members").delete().match({ group_id: group.id, user_id: uid }));
      onBack();
      await reload();
    } catch (error) {
      toast.error(explain(error));
    }
  };

  return (
    <Thread
      uid={uid}
      account={social.account}
      messages={messages}
      composer={
        <Composer
          onText={async (body) => {
            await run(() => supabase.from("group_messages").insert({ group_id: group.id, sender_id: uid, body }));
            await load();
          }}
        />
      }
      header={
        <>
          <Back onBack={onBack} />
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><Users size={18} /></span>
          <span className="min-w-0 flex-1 leading-tight">
            <strong className="block truncate text-sm">{group.name}</strong>
            <span className="block truncate text-[11px] text-neutral-500">{group.members.map((id) => (id === uid ? "vous" : social.account(id)?.handle)).filter(Boolean).join(", ")}</span>
          </span>
          <button type="button" onClick={leave} aria-label={owner ? "Supprimer le groupe" : "Quitter le groupe"} className="p-2 text-red-600">{owner ? <Trash2 size={19} /> : <LogOut size={19} />}</button>
        </>
      }
    />
  );
}

export function NewChat({ social, inbox, onPick, onGroup, onClose }) {
  const [query, setQuery] = useState("");
  const [grouping, setGrouping] = useState(false);
  const [name, setName] = useState("");
  const [members, setMembers] = useState([]);
  const [busy, setBusy] = useState(false);
  const q = query.trim().toLowerCase();
  const list = social.others
    .filter((a) => (!grouping || social.isFriend(a.id)) && `${a.name} ${a.handle}`.toLowerCase().includes(q))
    .sort((a, b) => (social.follows[b.id] === "following") - (social.follows[a.id] === "following"))
    .slice(0, 30);

  const create = async (e) => {
    e.preventDefault();
    if (!members.length) return toast.error("Choisissez au moins un(e) ami(e)");
    setBusy(true);
    try {
      const id = await run(() => supabase.rpc("create_group", { group_name: name, members }));
      await inbox.reload();
      onGroup(id);
    } catch (error) {
      toast.error(explain(error));
      setBusy(false);
    }
  };

  return (
    <Sheet title={grouping ? "Nouveau groupe" : "Nouveau message"} onClose={onClose}>
      {!grouping && (
        <button type="button" onClick={() => (inbox.groups ? setGrouping(true) : toast.info("Groupes : exécutez d'abord 009_messagerie.sql dans Supabase."))} className="mb-2 flex w-full items-center gap-3 rounded-2xl border border-neutral-200 p-3 text-sm font-bold">
          <Users size={20} className="text-emerald-600" /> Créer un groupe
        </button>
      )}
      <form onSubmit={create}>
        {grouping && <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} placeholder="Nom du groupe" aria-label="Nom du groupe" className="mb-2 w-full rounded-xl border border-neutral-300 px-3 py-2.5" />}
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un compte" aria-label="Rechercher un compte" className="mb-2 w-full rounded-xl bg-neutral-100 px-3 py-2.5" />
        {list.map((a) => {
          const picked = members.includes(a.id);
          return (
            <button key={a.id} type="button" aria-pressed={grouping ? picked : undefined} onClick={() => (grouping ? setMembers((m) => (picked ? m.filter((x) => x !== a.id) : [...m, a.id])) : onPick(a.id))} className="flex w-full items-center gap-3 py-2 text-left">
              <Avatar account={a} />
              <span className="min-w-0 flex-1 text-sm"><strong className="block truncate">{a.name}</strong><span className="text-xs text-neutral-500">@{a.handle}</span></span>
              {grouping && <span className={`h-5 w-5 rounded-full border-2 ${picked ? "border-emerald-600 bg-emerald-600" : "border-neutral-300"}`} />}
            </button>
          );
        })}
        {!list.length && <p className="text-sm text-neutral-500">{grouping ? "Aucun(e) ami(e) : deux comptes doivent se suivre mutuellement." : "Aucun compte trouvé."}</p>}
        {grouping && <button type="submit" disabled={busy} className="mt-3 min-h-11 w-full rounded-xl bg-emerald-600 text-sm font-bold text-white disabled:opacity-50">{busy ? "Création…" : `Créer le groupe (${members.length})`}</button>}
      </form>
    </Sheet>
  );
}
