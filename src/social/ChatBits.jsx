// Petits éléments de la messagerie.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { WifiOff } from "lucide-react";
import Avatar from "./Avatar";
import { short, signedUrl, useOnline } from "./chat-utils";

export const OfflineBar = () =>
  useOnline() ? null : (
    <p role="alert" className="flex items-center justify-center gap-2 bg-neutral-900 py-2 text-xs font-bold text-surface">
      <WifiOff size={14} /> Aucune connexion Internet.
    </p>
  );

export function Presence({ account, seen, size = "w-12 h-12 text-lg" }) {
  return (
    <span className="relative shrink-0">
      <Avatar account={account} size={size} />
      {seen?.online && <span aria-label="En ligne" className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-surface bg-green-500" />}
      {seen && !seen.online && <span className="absolute -bottom-1 -right-2 rounded-full border border-surface bg-emerald-50 px-1 text-[10px] font-bold text-emerald-700">{short(seen.at)}</span>}
    </span>
  );
}

// Seuls les liens vers l'application deviennent cliquables.
export function Body({ text }) {
  const origin = window.location.origin;
  return text.split(/(\s+)/).map((part, i) =>
    part.startsWith(`${origin}/`)
      ? <Link key={i} to={part.slice(origin.length)} className="underline break-all">Voir la cause</Link>
      : part
  );
}

export function Media({ path, type }) {
  const [url, setUrl] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    signedUrl(path).then((u) => alive && setUrl(u), () => alive && setFailed(true));
    return () => { alive = false; };
  }, [path]);
  if (failed) return <span className="block rounded-2xl bg-neutral-100 px-3 py-2 text-xs text-neutral-500">Fichier indisponible</span>;
  if (!url) return <span className="block h-24 w-40 animate-pulse rounded-2xl bg-neutral-200" />;
  if (type === "audio") return <audio src={url} controls preload="metadata" className="max-w-full" />;
  if (type === "video") return <video src={url} controls playsInline preload="metadata" className="max-h-72 rounded-2xl bg-black" />;
  return <a href={url} target="_blank" rel="noreferrer"><img src={url} alt="Photo envoyée" className="max-h-72 rounded-2xl" /></a>;
}
