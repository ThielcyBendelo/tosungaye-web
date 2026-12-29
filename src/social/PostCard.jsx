import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bookmark, Heart, HeartHandshake, Lock, Menu, MessageCircle, Repeat2, RotateCcw, Send, ShieldCheck } from "lucide-react";
import PostSheet from "./PostSheets";
import Gallery from "./Gallery";
import Avatar from "./Avatar";

const money = (value, currency) => `${value.toLocaleString("fr-FR")} ${currency}`;

export default function PostCard({ post, social, onSupport, compact }) {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [panel, setPanel] = useState(null); // "comments" | "share" | "options"
  const [ended, setEnded] = useState(false);

  const author = social.account(post.authorId);
  const { campaign } = post;
  const liked = social.liked[post.id];
  const reposted = social.reposted[post.id];
  const saved = social.saved[post.id];
  const comments = [...post.comments, ...(social.comments[post.id] || [])];
  const progress = Math.min(Math.round((campaign.currentAmount / campaign.targetAmount) * 100), 100);
  const action = "flex items-center gap-1.5 min-h-11 px-1.5 text-xs font-bold";

  return (
    <article className="anim-page flex flex-col bg-surface border-b-4 sm:border border-neutral-200 sm:rounded-2xl sm:mb-4 overflow-hidden">
      <header className="flex items-center gap-3 px-3 py-2">
        <Link to={`/profil/${author.id}`} className="flex items-center gap-3 flex-1 min-w-0">
          <Avatar account={author} />
          <span className="min-w-0">
            <span className="flex items-center gap-1 text-sm font-bold">
              <span className="truncate">{author.name}</span>
              {author.verified && <ShieldCheck size={14} className="shrink-0 text-emerald-600" aria-label="Compte vérifié" />}
              {author.isPrivate && <Lock size={12} className="shrink-0" aria-label="Compte privé" />}
            </span>
            <span className="block text-[11px] text-neutral-500">{campaign.city} · {campaign.category}</span>
          </span>
        </Link>
        <button type="button" onClick={() => setPanel("options")} aria-label="Options" className="p-2.5">
          <Menu size={20} />
        </button>
      </header>

      <div className="relative min-h-0 shrink-0 overflow-hidden bg-black aspect-square sm:aspect-[4/3] lg:aspect-[16/10]">
        {post.media.type === "video" ? (
          <video
            ref={videoRef}
            src={post.media.url}
            controls
            playsInline
            preload="metadata"
            onEnded={() => setEnded(true)}
            onPlay={() => setEnded(false)}
            className="w-full h-full object-contain"
          />
        ) : post.media.urls?.length > 1 ? (
          <Gallery urls={post.media.urls} alt={campaign.title} />
        ) : (
          <img src={post.media.url} alt={campaign.title} loading="lazy" className="w-full h-full object-cover" />
        )}
        {ended && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70">
            <button type="button" onClick={() => navigate("/reels")} className="bg-surface rounded-full px-4 py-2.5 text-xs font-bold">
              Regarder d'autres reels
            </button>
            <button type="button" onClick={() => videoRef.current?.play()} className="flex items-center gap-2 text-white text-xs font-bold py-2">
              <RotateCcw size={16} /> Revoir
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 px-2">
        <button type="button" className={action} aria-pressed={!!liked} aria-label="J'aime" onClick={() => social.toggle("liked", post.id)}>
          <Heart size={23} className={liked ? "anim-pop fill-red-500 text-red-500" : ""} /> {post.likes + (liked ? 1 : 0)}
        </button>
        <button type="button" className={action} aria-label="Commentaires" onClick={() => setPanel("comments")}>
          <MessageCircle size={23} /> {comments.length}
        </button>
        <button type="button" className={action} aria-pressed={!!reposted} aria-label="Republier" onClick={() => social.toggle("reposted", post.id)}>
          <Repeat2 size={23} className={reposted ? "text-emerald-600" : ""} /> {post.reposts + (reposted ? 1 : 0)}
        </button>
        <button type="button" className={action} aria-label="Partager" onClick={() => setPanel("share")}>
          <Send size={21} />
        </button>
        <button type="button" className={`${action} ml-auto`} aria-pressed={!!saved} aria-label="Enregistrer" onClick={() => social.toggle("saved", post.id)}>
          <Bookmark size={23} className={saved ? "fill-neutral-900" : ""} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 px-3 pb-3">
        <h3 className={`font-bold text-sm leading-snug ${compact ? "line-clamp-2" : ""}`}>{campaign.title}</h3>
        <p className={`text-xs text-neutral-600 ${compact ? "line-clamp-2" : ""}`}>{post.caption}</p>
        <div className={`h-2 shrink-0 rounded-full bg-neutral-100 overflow-hidden ${compact ? "mt-auto" : ""}`} role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-emerald-600" style={{ width: `${progress}%` }} />
        </div>
        <p className="flex justify-between text-xs">
          <span>
            <strong>{money(campaign.currentAmount, campaign.currency)}</strong> sur {money(campaign.targetAmount, campaign.currency)}
          </span>
          <strong className="text-emerald-700">{progress}%</strong>
        </p>
        <button
          type="button"
          disabled={!campaign.verified}
          onClick={() => onSupport(campaign)}
          className="w-full min-h-11 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-neutral-300 disabled:text-neutral-600 text-white text-sm font-bold"
        >
          <HeartHandshake size={18} /> Soutenir la cause
        </button>
        {!campaign.verified && <p className="text-[11px] text-amber-700 text-center">Dons ouverts après vérification du dossier.</p>}
        {!campaign.verified && social.isStaff && (
          <Link to="/admin?tab=causes" className="block rounded-xl border border-emerald-600 py-2.5 text-center text-xs font-bold text-emerald-700">Examiner ce dossier</Link>
        )}
      </div>

      {panel && <PostSheet name={panel} post={post} social={social} onClose={() => setPanel(null)} />}
    </article>
  );
}
