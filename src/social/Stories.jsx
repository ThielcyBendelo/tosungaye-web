// Stories : barre de cercles sur l'accueil et lecture en plein écran (24 heures).
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Send, Trash2, X } from "lucide-react";
import { toast } from "react-toastify";
import { supabase } from "../lib/supabase";
import { explain, run } from "../site/api";
import Avatar from "./Avatar";
import Sheet from "./Sheet";
import { compress } from "./images";

const SEEN = "ty_stories_vues";
const IMAGE_MS = 5000;

const readSeen = () => {
  try {
    return JSON.parse(localStorage.getItem(SEEN)) || [];
  } catch {
    return [];
  }
};
const age = (at) => {
  const minutes = Math.max(1, Math.round((Date.now() - at) / 60000));
  return minutes < 60 ? `${minutes} min` : `${Math.round(minutes / 60)} h`;
};

// La réponse arrive dans la messagerie ; sans 010_discussion.sql, comme un message ordinaire.
function Reply({ uid, to, onBusy }) {
  const [text, setText] = useState("");
  const send = async (e) => {
    e.preventDefault();
    const message = { sender_id: uid, recipient_id: to, body: text.trim() };
    if (!message.body) return;
    try {
      const { error } = await supabase.from("messages").insert({ ...message, story_reply: true });
      if (error) await run(() => supabase.from("messages").insert(message));
      setText("");
      e.target.querySelector("input").blur();
      toast.success("Réponse envoyée");
    } catch (error) {
      toast.error(explain(error));
    }
  };
  return (
    <form onSubmit={send} className="relative flex gap-2">
      <input value={text} onChange={(e) => setText(e.target.value)} onFocus={() => onBusy(true)} onBlur={() => onBusy(false)} maxLength={500} placeholder="Répondre à la story…" aria-label="Répondre à la story" className="min-w-0 flex-1 rounded-full border border-white/50 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-white/70" />
      <button type="submit" aria-label="Envoyer la réponse" onMouseDown={(e) => e.preventDefault()} className="rounded-full border border-white/50 p-2.5"><Send size={18} /></button>
    </form>
  );
}

function Viewer({ social, groups, start, onSeen, onClose }) {
  const [position, setPosition] = useState({ group: start, index: 0 });
  const [progress, setProgress] = useState(0);
  const [replying, setReplying] = useState(false); // la story attend pendant qu'on écrit
  const group = groups[position.group];
  const story = group?.stories[Math.min(position.index, group.stories.length - 1)];

  const move = useCallback((step) => {
    setProgress(0);
    setPosition(({ group: g, index }) => {
      const next = index + step;
      if (next >= 0 && next < (groups[g]?.stories.length || 0)) return { group: g, index: next };
      return { group: g + Math.sign(step), index: 0 };
    });
  }, [groups]);

  useEffect(() => {
    if (!story) onClose();
    else onSeen(story.id);
  }, [story, onClose, onSeen]);

  // Une image reste 5 secondes ; une vidéo, jusqu'à sa fin.
  useEffect(() => {
    if (story?.type !== "image" || replying) return undefined;
    const timer = setTimeout(() => move(1), IMAGE_MS);
    return () => clearTimeout(timer);
  }, [story, move, replying]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.target.tagName === "INPUT") return;
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [move, onClose]);

  if (!story) return null;
  const { account } = group;
  const mine = account.id === social.me.id;

  return (
    <div role="dialog" aria-modal="true" aria-label={`Story de ${account.name}`} className="anim-overlay fixed inset-0 z-[55] flex justify-center bg-black text-white">
      <div className="relative h-full w-full max-w-md">
        {story.type === "video" ? (
          <video key={story.id} src={story.url} autoPlay playsInline onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / e.currentTarget.duration || 0)} onEnded={() => move(1)} className="h-full w-full object-contain" />
        ) : (
          <img key={story.id} src={story.url} alt={story.caption || `Story de ${account.name}`} className="h-full w-full object-contain" />
        )}
        <button type="button" aria-label="Story précédente" onClick={() => move(-1)} className="absolute inset-y-0 left-0 w-1/3" />
        <button type="button" aria-label="Story suivante" onClick={() => move(1)} className="absolute inset-y-0 right-0 w-1/3" />

        <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-2 pb-6">
          <div className="flex gap-1">
            {group.stories.map((s, i) => (
              <span key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                {i < position.index && <span className="block h-full w-full bg-white" />}
                {i === position.index && (s.type === "video"
                  ? <span className="block h-full bg-white" style={{ width: `${progress * 100}%` }} />
                  : <span className="block h-full bg-white" style={{ animation: `story ${IMAGE_MS}ms linear forwards` }} />)}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Avatar account={account} />
            <span className="min-w-0 flex-1 truncate text-sm font-bold">{account.handle} <span className="font-normal text-white/70">· {age(story.at)}</span></span>
            {mine && <button type="button" aria-label="Supprimer la story" onClick={() => window.confirm("Supprimer cette story ?") && social.deleteStory(story.id)} className="p-2"><Trash2 size={20} /></button>}
            <button type="button" aria-label="Fermer" onClick={onClose} className="p-2"><X size={24} /></button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 space-y-3 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10">
          {story.caption && <p className="text-center text-sm">{story.caption}</p>}
          {!mine && social.signedIn && social.remote && <Reply key={story.id} uid={social.me.id} to={account.id} onBusy={setReplying} />}
        </div>

        {position.group > 0 && <span className="pointer-events-none absolute left-1 top-1/2 hidden opacity-70 sm:block"><ChevronLeft /></span>}
        <span className="pointer-events-none absolute right-1 top-1/2 hidden opacity-70 sm:block"><ChevronRight /></span>
      </div>
    </div>
  );
}

function NewStory({ social, file, onClose }) {
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [url] = useState(() => URL.createObjectURL(file));
  const publish = async (e) => {
    e.preventDefault();
    setBusy(true);
    const done = await social.addStory(await compress(file), caption.trim());
    setBusy(false);
    if (!done) return;
    toast.success("Story publiée pour 24 heures");
    onClose();
  };
  return (
    <Sheet title="Nouvelle story" onClose={onClose}>
      <form onSubmit={publish} className="space-y-3">
        {file.type.startsWith("video/") ? <video src={url} controls className="max-h-72 w-full rounded-2xl bg-black" /> : <img src={url} alt="Aperçu" className="max-h-72 w-full rounded-2xl bg-black object-contain" />}
        <input value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={150} placeholder="Légende (facultative)" aria-label="Légende" className="w-full rounded-xl border border-neutral-300 px-3 py-2.5" />
        <button type="submit" disabled={busy} className="min-h-11 w-full rounded-xl bg-emerald-600 text-sm font-bold text-white disabled:opacity-50">{busy ? "Envoi…" : "Publier la story"}</button>
      </form>
    </Sheet>
  );
}

export default function Stories({ social }) {
  const input = useRef(null);
  const [seen, setSeen] = useState(readSeen);
  const [viewing, setViewing] = useState(null); // groupes figés pendant la lecture
  const [file, setFile] = useState(null);
  const onSeen = useCallback((id) => setSeen((list) => {
    if (list.includes(id)) return list;
    const next = [...list, id].slice(-500);
    localStorage.setItem(SEEN, JSON.stringify(next));
    return next;
  }), []);
  const close = useCallback(() => setViewing(null), []);

  if (social.loading) {
    return (
      <div className="flex gap-3 overflow-hidden bg-surface px-3 py-3" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-16 w-16 shrink-0 animate-pulse rounded-full bg-neutral-200" />)}
      </div>
    );
  }
  if (!social.stories || !social.signedIn) return null;

  const groupOf = (account) => {
    const stories = social.stories.filter((s) => s.authorId === account.id).sort((a, b) => a.at - b.at);
    return { account, stories, unseen: stories.some((s) => !seen.includes(s.id)) };
  };
  const mine = groupOf(social.me);
  const others = social.others
    .filter((a) => social.follows[a.id] === "following")
    .map(groupOf)
    .filter((g) => g.stories.length)
    .sort((a, b) => b.unseen - a.unseen);
  const groups = [...(mine.stories.length ? [mine] : []), ...others];

  // Les stories supprimées pendant la lecture disparaissent aussitôt.
  const alive = viewing?.groups
    .map((g) => ({ ...g, stories: g.stories.filter((s) => social.stories.some((x) => x.id === s.id)) }))
    .filter((g) => g.stories.length);

  const circle = (group, label) => (
    <span className="flex w-[72px] flex-col items-center gap-1">
      <span className={`rounded-full p-[3px] ${!group.stories.length ? "bg-neutral-200" : group.unseen ? "bg-gradient-to-tr from-amber-400 via-orange-500 to-pink-500" : "bg-neutral-300"}`}>
        <span className="block rounded-full bg-surface p-[2px]"><Avatar account={group.account} size="w-14 h-14 text-lg" /></span>
      </span>
      <span className={`w-full truncate text-center text-[11px] ${group.unseen ? "font-semibold" : "text-neutral-500"}`}>{label}</span>
    </span>
  );
  const open = (group) => setViewing({ groups, start: groups.indexOf(group) });

  return (
    <section aria-label="Stories" className="border-b border-neutral-200 bg-surface sm:mb-4 sm:rounded-2xl sm:border">
      <div className="flex gap-2 overflow-x-auto px-3 py-3">
        <div className="relative shrink-0">
          <button type="button" onClick={() => (mine.stories.length ? open(mine) : input.current.click())} aria-label={mine.stories.length ? "Voir votre story" : "Ajouter une story"}>
            {circle(mine, "Votre story")}
          </button>
          <button type="button" onClick={() => input.current.click()} aria-label="Ajouter à votre story" className="absolute right-1 top-11 rounded-full border-2 border-surface bg-emerald-600 p-0.5 text-white"><Plus size={14} /></button>
        </div>
        {others.map((g) => (
          <button key={g.account.id} type="button" onClick={() => open(g)} aria-label={`Story de ${g.account.name}${g.unseen ? ", non vue" : ""}`} className="shrink-0">{circle(g, g.account.handle)}</button>
        ))}
        {!others.length && <p className="self-center px-2 text-xs text-neutral-500">Les stories des comptes que vous suivez apparaîtront ici.</p>}
      </div>
      <input
        ref={input} type="file" accept="image/jpeg,image/png,image/webp,video/*" className="sr-only" aria-label="Fichier de la story"
        onChange={(e) => {
          const next = e.target.files[0];
          e.target.value = "";
          if (!next) return;
          if (next.size > 50 * 1024 * 1024) return toast.error("Fichier trop lourd (50 Mo maximum)");
          setFile(next);
        }}
      />
      {file && <NewStory social={social} file={file} onClose={() => setFile(null)} />}
      {viewing && <Viewer social={social} groups={alive} start={viewing.start} onSeen={onSeen} onClose={close} />}
    </section>
  );
}
