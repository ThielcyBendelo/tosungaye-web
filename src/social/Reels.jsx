// Vidéos courtes en plein écran, l'une sous l'autre.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Equal, Heart, HeartHandshake, MessageCircle, Play, Plus, Repeat2, Send, Volume2, VolumeX } from "lucide-react";
import Avatar from "./Avatar";
import FollowButton from "./FollowButton";
import PostSheet from "./PostSheets";

const round = "flex flex-col items-center gap-0.5 text-[11px] font-bold drop-shadow";

const likedBy = (handles) =>
  handles.length > 1 ? `Aimé par ${handles[0]} et ${handles.length - 1} autre(s) ami(e)s` : `Aimé par ${handles[0]}`;

function Reel({ post, social, muted, onMuted, onSupport }) {
  const box = useRef(null);
  const video = useRef(null);
  const counted = useRef(false);
  const [paused, setPaused] = useState(false);
  const [more, setMore] = useState(false);
  const [panel, setPanel] = useState(null);
  const { addView } = social;
  const view = useRef(addView);

  useEffect(() => {
    view.current = addView;
  });

  // Lecture seulement quand la vidéo est à l'écran ; vue comptée après 2 secondes.
  useEffect(() => {
    const player = video.current;
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (!entry.isIntersecting) return player.pause();
      player.play().catch(() => setPaused(true));
      if (!counted.current) {
        timer = setTimeout(() => {
          counted.current = true;
          view.current(post.id);
        }, 2000);
      }
    }, { threshold: 0.6 });
    observer.observe(box.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [post.id]);

  const author = social.account(post.authorId);
  const { campaign } = post;
  const liked = social.liked[post.id];
  const reposted = social.reposted[post.id];
  const saved = social.saved[post.id];
  const comments = post.comments.length + (social.comments[post.id]?.length || 0);
  const friends = social.friendLikes[post.id];
  const toggle = () => (video.current.paused ? video.current.play().catch(() => {}) : video.current.pause());

  return (
    <article ref={box} className="relative h-full w-full shrink-0 snap-start snap-always overflow-hidden bg-black text-white">
      <video ref={video} src={post.media.url} loop playsInline muted={muted} preload="metadata" onClick={toggle} onPlay={() => setPaused(false)} onPause={() => setPaused(true)} aria-label={campaign.title} className="h-full w-full object-contain" />
      {paused && <Play size={56} className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80" />}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

      <div className="absolute bottom-3 right-2 flex flex-col items-center gap-4">
        <button type="button" className={round} aria-pressed={!!liked} aria-label="J'aime" onClick={() => social.toggle("liked", post.id)}>
          <Heart size={28} className={liked ? "anim-pop fill-red-500 text-red-500" : ""} />{post.likes + (liked ? 1 : 0)}
        </button>
        <button type="button" className={round} aria-label="Commentaires" onClick={() => setPanel("comments")}><MessageCircle size={28} />{comments}</button>
        <button type="button" className={round} aria-pressed={!!reposted} aria-label="Republier" onClick={() => social.toggle("reposted", post.id)}>
          <Repeat2 size={28} className={reposted ? "text-emerald-400" : ""} />{post.reposts + (reposted ? 1 : 0)}
        </button>
        <button type="button" className={round} aria-label="Partager" onClick={() => setPanel("share")}><Send size={26} /></button>
        <button type="button" className={round} aria-pressed={!!saved} aria-label="Enregistrer" onClick={() => social.toggle("saved", post.id)}>
          <Bookmark size={28} className={saved ? "fill-white" : ""} />
        </button>
        <button type="button" className={round} aria-label="Options" onClick={() => setPanel("options")}><Equal size={28} /></button>
        <button type="button" className={round} aria-pressed={!muted} aria-label={muted ? "Activer le son" : "Couper le son"} onClick={onMuted}>
          {muted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      </div>

      <div className="absolute bottom-3 left-3 right-16 space-y-2">
        <div className="flex items-center gap-2">
          <Link to={`/profil/${author.id}`} className="flex min-w-0 items-center gap-2 text-sm font-bold">
            <Avatar account={author} />
            <span className="truncate">{author.handle}</span>
          </Link>
          {!social.isMine(author.id) && <span className="text-neutral-900"><FollowButton id={author.id} social={social} /></span>}
        </div>
        <button type="button" aria-expanded={more} onClick={() => setMore((m) => !m)} className={`block w-full text-left text-xs ${more ? "max-h-32 overflow-y-auto" : "line-clamp-2"}`}>
          <strong className="block text-sm">{campaign.title}</strong>
          {post.caption}
        </button>
        {friends?.length > 0 && <p className="text-[11px] text-white/80">{likedBy(friends)}</p>}
        <button type="button" disabled={!campaign.verified} onClick={() => onSupport(campaign)} className="flex w-full min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 disabled:bg-white/20 text-sm font-bold">
          <HeartHandshake size={18} /> Soutenir la cause
        </button>
        {!campaign.verified && <p className="text-center text-[11px] text-amber-300">Dons ouverts après vérification du dossier.</p>}
      </div>

      {panel && (
        <div className="text-neutral-900">
          <PostSheet name={panel} post={post} social={social} onClose={() => setPanel(null)} />
        </div>
      )}
    </article>
  );
}

export default function Reels({ social, onSupport, onCreate }) {
  const [tab, setTab] = useState("all");
  const [muted, setMuted] = useState(true);
  const videos = social.posts.filter((p) => p.media.type === "video" && !social.hidden[p.id] && social.canSee(p.authorId));
  const list = tab === "all" ? videos : videos.filter((p) => social.isFriend(p.authorId) || social.friendLikes[p.id]);

  return (
    <div className="relative mx-auto h-[calc(100dvh-3.5rem-env(safe-area-inset-bottom))] lg:h-dvh max-w-md bg-black text-white">
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent px-2 py-2">
        <button type="button" onClick={() => onCreate("reel")} aria-label="Créer un Reel" className="p-2"><Plus size={28} /></button>
        <div className="flex gap-5">
          {[["all", "Reels"], ["friends", "Ami(e)s"]].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)} className={`py-2 text-base font-bold ${tab === key ? "border-b-2 border-white" : "text-white/60"}`}>{label}</button>
          ))}
        </div>
        <span className="w-11" />
      </div>
      {list.length ? (
        <div key={tab} className="flex h-full flex-col overflow-y-auto snap-y snap-mandatory">
          {list.map((p) => <Reel key={p.id} post={p} social={social} muted={muted} onMuted={() => setMuted((m) => !m)} onSupport={onSupport} />)}
        </div>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center text-sm">
          <p>{tab === "all" ? "Aucune vidéo pour le moment." : "Aucune vidéo de vos ami(e)s. Deux comptes qui se suivent deviennent ami(e)s."}</p>
          <button type="button" onClick={() => onCreate("reel")} className="rounded-xl bg-emerald-600 px-4 py-2.5 font-bold">Créer un Reel</button>
        </div>
      )}
    </div>
  );
}
