// Panneaux communs aux cartes et aux Reels : commentaires, partage, options.
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Link2, Music2, Send, Share2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import { explain, run } from "../site/api";
import Avatar from "./Avatar";
import Sheet from "./Sheet";

const row = "flex w-full items-center gap-3 text-left py-3 border-b border-neutral-100 text-sm font-semibold";
const linkOf = (post) => `${window.location.origin}/profil/${post.authorId}`;

const copyLink = async (post) => {
  try {
    await navigator.clipboard.writeText(linkOf(post));
    toast.success("Lien copié");
  } catch {
    toast.error("Impossible de copier le lien");
  }
};

function Comments({ post, social, onClose }) {
  const [draft, setDraft] = useState("");
  const comments = [...post.comments, ...(social.comments[post.id] || [])];
  const submit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    social.addComment(post.id, draft.trim());
    setDraft("");
  };
  return (
    <Sheet title={`Commentaires (${comments.length})`} onClose={onClose}>
      {!comments.length && <p className="mb-3 text-sm text-neutral-500">Soyez le premier à encourager.</p>}
      {comments.map((c) => (
        <p key={c.id} className="text-sm mb-3"><strong>{c.author}</strong> {c.text}</p>
      ))}
      <form onSubmit={submit} className="flex gap-2">
        <input value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={500} placeholder="Ajouter un commentaire" aria-label="Commentaire" className="flex-1 min-w-0 border border-neutral-300 rounded-xl px-3 py-2" />
        <button type="submit" className="bg-neutral-900 text-surface rounded-xl px-4 text-xs font-bold">Envoyer</button>
      </form>
    </Sheet>
  );
}

function Share({ post, social, onClose }) {
  const [sent, setSent] = useState({});
  const send = async (id) => {
    setSent((s) => ({ ...s, [id]: true }));
    try {
      await run(() => supabase.from("messages").insert({ sender_id: social.me.id, recipient_id: id, body: `${post.campaign.title}\n${linkOf(post)}` }));
    } catch (error) {
      setSent((s) => ({ ...s, [id]: false }));
      toast.error(explain(error));
    }
  };
  const native = async () => {
    try {
      await navigator.share({ title: post.campaign.title, url: linkOf(post) });
    } catch {
      /* partage annulé par l'utilisateur */
    }
  };
  const contacts = social.remote && social.signedIn ? social.others.filter((a) => social.follows[a.id] === "following") : [];
  return (
    <Sheet title="Partager" onClose={onClose}>
      {contacts.map((a) => (
        <div key={a.id} className="flex items-center gap-3 py-2">
          <Avatar account={a} />
          <span className="flex-1 min-w-0 truncate text-sm font-semibold">{a.name}</span>
          <button type="button" disabled={sent[a.id]} onClick={() => send(a.id)} className="rounded-lg bg-emerald-600 disabled:bg-neutral-300 disabled:text-neutral-600 px-3 py-1.5 text-xs font-bold text-white">{sent[a.id] ? "Envoyé" : "Envoyer"}</button>
        </div>
      ))}
      {social.remote && !contacts.length && <p className="pb-2 text-xs text-neutral-500">Suivez des comptes pour leur envoyer en message privé.</p>}
      <button type="button" className={row} onClick={() => copyLink(post)}><Link2 size={18} /> Copier le lien</button>
      {navigator.share && <button type="button" className={row} onClick={native}><Share2 size={18} /> Autres applications</button>}
    </Sheet>
  );
}

function Options({ post, social, onClose }) {
  const [audio, setAudio] = useState(false);
  const author = social.account(post.authorId);
  const saved = social.saved[post.id];
  const report = () => {
    social.report?.(post.id);
    social.toggle("hidden", post.id);
    toast.info(social.report ? "Signalement envoyé, publication masquée." : "Publication masquée (démonstration).");
  };
  const items = [
    [social.favorites[author.id] ? "Retirer des favoris" : "Ajouter aux favoris", () => social.toggle("favorites", author.id), !social.isMine(author.id)],
    [saved ? "Retirer des enregistrements" : "Enregistrer", () => social.toggle("saved", post.id), true],
    ["Copier le lien", () => copyLink(post), true],
    ["Ne plus voir cette publication", () => social.toggle("hidden", post.id), true],
    ["Signaler", report, true],
  ];
  return (
    <Sheet title="Options" onClose={onClose}>
      {items.filter(([, , show]) => show).map(([label, action]) => (
        <button key={label} type="button" onClick={() => { onClose(); action(); }} className={row}>{label}</button>
      ))}
      {post.media.type === "video" && (
        <>
          <button type="button" className={row} aria-expanded={audio} onClick={() => setAudio((a) => !a)}><Music2 size={18} /> Détails audio</button>
          {audio && <p className="py-2 text-xs text-neutral-500">Son original de <Link to={`/profil/${author.id}`} className="font-bold">@{author.handle}</Link></p>}
        </>
      )}
      <Link to={`/profil/${author.id}`} className={row}><Send size={18} /> Voir le profil</Link>
    </Sheet>
  );
}

export default function PostSheet({ name, ...props }) {
  const Content = { comments: Comments, share: Share, options: Options }[name];
  return Content ? <Content {...props} /> : null;
}
