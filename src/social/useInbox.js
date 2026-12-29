// Messages, groupes et présence, actualisés toutes les 10 secondes.
import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import { explain, run } from "../site/api";

export const NOTIFS = "ty_notifs";
const ONLINE_MS = 150000;
const EMPTY = { uid: null, messages: null, failure: "", groups: null, presence: {}, visible: true, rich: false, blocked: [] };
const COLS = "id,sender_id,recipient_id,body,read_at,created_at";

const latest = (cols) => supabase.from("messages").select(cols).order("created_at", { ascending: false }).limit(300);
// « rich » : les colonnes de 010_discussion.sql existent.
const loadMessages = async () => {
  const { data, error } = await latest(`${COLS},media_path,media_type,story_reply`);
  return error ? { rich: false, messages: await run(() => latest(COLS)) } : { rich: true, messages: data };
};

// Fonctions de 009_messagerie.sql : null tant que le fichier n'est pas exécuté.
const optional = async (query) => {
  const { data, error } = await query;
  return error ? null : data;
};

const notify = () => {
  if (!document.hidden || localStorage.getItem(NOTIFS) !== "1" || window.Notification?.permission !== "granted") return;
  try {
    new Notification("Tosunga Ye", { body: "Vous avez un nouveau message", icon: "/icon-192.png", tag: "message" });
  } catch {
    /* non pris en charge par ce navigateur */
  }
};

export default function useInbox(uid) {
  const [state, setState] = useState(EMPTY);
  const unreadBefore = useRef(null);

  const load = useCallback(async () => {
    if (!uid) return;
    try {
      const [{ messages, rich }, groups, seen, blocks] = await Promise.all([
        loadMessages(),
        optional(supabase.rpc("group_inbox")),
        optional(supabase.rpc("friends_presence")),
        optional(supabase.from("blocks").select("blocked_id")),
      ]);
      const unread = messages.filter((m) => m.recipient_id === uid && !m.read_at).length + (groups || []).reduce((n, g) => n + Number(g.unread), 0);
      if (unreadBefore.current?.uid === uid && unread > unreadBefore.current.count) notify();
      unreadBefore.current = { uid, count: unread };
      const now = Date.now();
      const presence = Object.fromEntries((seen || []).map((p) => [p.user_id, { at: Date.parse(p.last_seen), online: now - Date.parse(p.last_seen) < ONLINE_MS }]));
      setState((s) => ({ ...s, uid, messages, groups, presence, rich, blocked: (blocks || []).map((b) => b.blocked_id), failure: "" }));
    } catch (error) {
      setState((s) => ({ ...(s.uid === uid ? s : EMPTY), uid, failure: explain(error) }));
    }
  }, [uid]);

  // « show » absent : simple signe de vie ; sinon change la visibilité.
  const touch = useCallback(async (show = null) => {
    if (!uid) return;
    const visible = await optional(supabase.rpc("touch_presence", { show }));
    if (visible !== null) setState((s) => ({ ...s, visible }));
  }, [uid]);

  useEffect(() => {
    load();
    const timer = setInterval(load, 10000);
    return () => clearInterval(timer);
  }, [load]);

  useEffect(() => {
    const beat = () => !document.hidden && touch();
    beat();
    const timer = setInterval(beat, 60000);
    return () => clearInterval(timer);
  }, [touch]);

  // Jamais les messages d'un autre compte juste après une bascule.
  const current = state.uid === uid ? state : EMPTY;
  const unread = !!current.messages?.some((m) => m.recipient_id === uid && !m.read_at) || !!current.groups?.some((g) => Number(g.unread) > 0);
  return { messages: current.messages, failure: current.failure, groups: current.groups, presence: current.presence, visible: current.visible, rich: current.rich, blocked: current.blocked, unread, reload: load, touch };
}
