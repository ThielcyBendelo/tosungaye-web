// Messages de la personne connectée, actualisés toutes les 10 secondes.
import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { explain, run } from "../site/api";

export default function useInbox(uid) {
  const [state, setState] = useState({ uid: null, messages: null, failure: "" });

  const load = useCallback(async () => {
    if (!uid) return;
    try {
      const messages = await run(() => supabase.from("messages").select("id,sender_id,recipient_id,body,read_at,created_at").order("created_at", { ascending: false }).limit(300));
      setState({ uid, messages, failure: "" });
    } catch (error) {
      setState((s) => ({ uid, messages: s.uid === uid ? s.messages : null, failure: explain(error) }));
    }
  }, [uid]);

  useEffect(() => {
    load();
    const timer = setInterval(load, 10000);
    return () => clearInterval(timer);
  }, [load]);

  // Jamais les messages d'un autre compte juste après une bascule.
  const current = state.uid === uid ? state : { messages: null, failure: "" };
  return { messages: current.messages, failure: current.failure, reload: load };
}
