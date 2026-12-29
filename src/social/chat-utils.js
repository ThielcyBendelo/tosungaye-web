// Outils communs à la messagerie.
import { useSyncExternalStore } from "react";
import { supabase } from "../lib/supabase";
import { run } from "../site/api";

const watch = (listener) => {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
};
export const useOnline = () => useSyncExternalStore(watch, () => navigator.onLine);

export const short = (time) => {
  const seconds = Math.max(0, (Date.now() - time) / 1000);
  return seconds < 3600 ? `${Math.max(1, Math.round(seconds / 60))} min` : `${Math.round(seconds / 3600)} h`;
};

// Heure aujourd'hui, jour cette semaine, date ensuite.
export const when = (date) => {
  const d = new Date(date);
  const days = (Date.now() - d.getTime()) / 86400000;
  if (d.toDateString() === new Date().toDateString()) return d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString("fr-FR", days < 7 ? { weekday: "short" } : { day: "numeric", month: "short" });
};

export const markRead = (ids) =>
  run(() => supabase.from("messages").update({ read_at: new Date().toISOString() }).in("sender_id", ids).is("read_at", null));

const MEDIA = { image: "📷 Photo", video: "🎥 Vidéo", audio: "🎤 Message vocal" };
export const preview = (m) => m.body || MEDIA[m.media_type] || "Message";

// Thème et pseudo choisis pour une discussion : propres à cet appareil et à ce compte.
export const THEMES = { bleu: "bg-blue-600", vert: "bg-emerald-600", violet: "bg-violet-600", rose: "bg-pink-600" };
export const chatPrefs = (uid) => {
  try {
    return JSON.parse(localStorage.getItem(`ty_chat_${uid}`)) || {};
  } catch {
    return {};
  }
};
export const saveChatPrefs = (uid, id, change) => {
  const all = chatPrefs(uid);
  all[id] = { ...all[id], ...change };
  localStorage.setItem(`ty_chat_${uid}`, JSON.stringify(all));
  return all[id];
};

// Les fichiers de discussion sont privés : lien signé valable une heure.
const links = new Map();
export const signedUrl = async (path) => {
  const known = links.get(path);
  if (known && known.until > Date.now()) return known.url;
  const { signedUrl: url } = await run(() => supabase.storage.from("chat").createSignedUrl(path, 3600));
  links.set(path, { url, until: Date.now() + 3000000 });
  return url;
};

export async function sendFile(uid, partnerId, file) {
  const type = file.type.split(";")[0];
  const kind = type.split("/")[0];
  if (!["image", "video", "audio"].includes(kind)) throw new Error("Seuls les photos, vidéos et sons sont acceptés.");
  if (file.size > 25 * 1024 * 1024) throw new Error("Fichier trop lourd (25 Mo maximum).");
  const path = `${uid}/${partnerId}/${crypto.randomUUID()}.${type.split("/")[1]}`;
  await run(() => supabase.storage.from("chat").upload(path, file, { contentType: type }));
  await run(() => supabase.from("messages").insert({ sender_id: uid, recipient_id: partnerId, body: "", media_path: path, media_type: kind }));
}

export const startCall = (id, video) => window.dispatchEvent(new CustomEvent("ty-call", { detail: { id, video } }));
