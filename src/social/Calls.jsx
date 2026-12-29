// Appels vocaux et vidéo d'appareil à appareil (WebRTC). La base ne sert qu'à la mise en relation.
import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MicOff, Phone, PhoneOff, Video, VideoOff } from "lucide-react";
import { toast } from "react-toastify";
import { supabase } from "../lib/supabase";
import { explain, run } from "../site/api";
import Avatar from "./Avatar";

// Sans relais TURN, certains réseaux mobiles empêchent la connexion.
const TURN = import.meta.env.VITE_TURN_URL;
const SERVERS = [
  { urls: "stun:stun.l.google.com:19302" },
  ...(TURN ? [{ urls: TURN, username: import.meta.env.VITE_TURN_USER, credential: import.meta.env.VITE_TURN_PASSWORD }] : []),
];
const RING_MS = 45000;

// L'offre et la réponse sont envoyées une fois toutes les adresses réseau trouvées.
const gathered = (pc) => new Promise((resolve) => {
  if (pc.iceGatheringState === "complete") return resolve();
  pc.addEventListener("icegatheringstatechange", () => pc.iceGatheringState === "complete" && resolve());
  setTimeout(resolve, 3000);
});

export default function Calls({ social, enabled }) {
  const uid = social.me.id;
  const [call, setCall] = useState(null); // { id, peer, video, state: "incoming" | "ringing" | "connecting" | "live" }
  const [muted, setMuted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const session = useRef({});
  const localView = useRef(null);
  const remoteView = useRef(null);

  const cleanup = useCallback(() => {
    const { pc, stream, timer } = session.current;
    clearTimeout(timer);
    stream?.getTracks().forEach((t) => t.stop());
    pc?.close();
    session.current = {};
    setCall(null);
    setMuted(false);
    setHidden(false);
  }, []);

  const hangUp = useCallback((status = "ended") => {
    const { id } = session.current;
    if (id) supabase.from("calls").update({ status }).eq("id", id).then(() => {});
    cleanup();
  }, [cleanup]);

  const connect = async (video) => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video });
    const pc = new RTCPeerConnection({ iceServers: SERVERS });
    stream.getTracks().forEach((t) => pc.addTrack(t, stream));
    const remote = new MediaStream();
    pc.ontrack = (e) => {
      remote.addTrack(e.track);
      if (remoteView.current) remoteView.current.srcObject = remote;
    };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "connected") {
        clearTimeout(session.current.timer);
        setCall((c) => c && { ...c, state: "live" });
      }
      if (pc.connectionState === "failed") {
        toast.error("Connexion impossible sur ce réseau.");
        hangUp();
      }
    };
    Object.assign(session.current, { pc, stream, remote });
    return pc;
  };

  const fail = (error) => {
    toast.error(error?.name === "NotAllowedError" || error?.name === "NotFoundError" ? "Autorisez le micro (et la caméra) dans le navigateur." : explain(error));
    hangUp();
  };

  const start = async ({ id: peer, video }) => {
    if (session.current.busy) return;
    session.current = { busy: true };
    setCall({ peer, video, state: "ringing" });
    try {
      const pc = await connect(video);
      await pc.setLocalDescription(await pc.createOffer());
      await gathered(pc);
      await supabase.from("calls").delete().eq("caller_id", uid);
      const row = await run(() => supabase.from("calls").insert({ caller_id: uid, callee_id: peer, video, offer: pc.localDescription.sdp }).select("id").single());
      session.current.id = row.id;
      session.current.timer = setTimeout(() => {
        toast.info("Pas de réponse.");
        hangUp();
      }, RING_MS);
      setCall((c) => c && { ...c, id: row.id });
    } catch (error) {
      fail(error);
    }
  };

  const answer = async () => {
    setCall((c) => ({ ...c, state: "connecting" }));
    try {
      const pc = await connect(call.video);
      await pc.setRemoteDescription({ type: "offer", sdp: session.current.offer });
      await pc.setLocalDescription(await pc.createAnswer());
      await gathered(pc);
      await run(() => supabase.from("calls").update({ answer: pc.localDescription.sdp, status: "accepted" }).eq("id", session.current.id));
    } catch (error) {
      fail(error);
    }
  };

  // Demandes d'appel depuis une discussion.
  const startRef = useRef(start);
  startRef.current = start;
  useEffect(() => {
    const onCall = (e) => startRef.current(e.detail);
    window.addEventListener("ty-call", onCall);
    return () => window.removeEventListener("ty-call", onCall);
  }, []);

  // Surveille les appels entrants, puis l'état de l'appel en cours.
  useEffect(() => {
    if (!enabled) return undefined;
    const poll = async () => {
      const { id, busy, pc } = session.current;
      if (id) {
        const { data, error } = await supabase.from("calls").select("status,answer").eq("id", id).maybeSingle();
        if (error || session.current.id !== id) return;
        if (!data || data.status === "ended" || data.status === "declined") {
          if (data?.status === "declined") toast.info("Appel refusé.");
          cleanup();
        } else if (data.answer && pc?.signalingState === "have-local-offer") {
          setCall((c) => c && { ...c, state: "connecting" });
          await pc.setRemoteDescription({ type: "answer", sdp: data.answer });
        }
      } else if (!busy) {
        const since = new Date(Date.now() - RING_MS).toISOString();
        const { data } = await supabase.from("calls").select("id,caller_id,video,offer").eq("callee_id", uid).eq("status", "ringing").gt("created_at", since).limit(1);
        const next = data?.[0];
        if (!next || session.current.busy) return;
        session.current = { busy: true, id: next.id, offer: next.offer };
        setCall({ id: next.id, peer: next.caller_id, video: next.video, state: "incoming" });
      }
    };
    const timer = setInterval(() => poll().catch(() => {}), 3000);
    return () => clearInterval(timer);
  }, [enabled, uid, cleanup]);

  // Changement de compte ou fermeture de la page : l'appel se termine.
  useEffect(() => () => hangUp(), [hangUp]);

  // Les vignettes sont créées après les flux : on les relie à l'affichage.
  useEffect(() => {
    if (localView.current) localView.current.srcObject = session.current.stream || null;
    if (remoteView.current) remoteView.current.srcObject = session.current.remote || null;
  }, [call]);

  if (!call) return null;
  const peer = social.account(call.peer);
  const incoming = call.state === "incoming";
  const label = { incoming: `Appel ${call.video ? "vidéo" : "vocal"} entrant`, ringing: "Sonnerie…", connecting: "Connexion…", live: "En communication" }[call.state];
  const toggle = (kind, off, set) => {
    session.current.stream?.getTracks().filter((t) => t.kind === kind).forEach((t) => { t.enabled = off; });
    set(!off);
  };
  const round = "flex h-14 w-14 items-center justify-center rounded-full";

  return (
    <div role="dialog" aria-modal="true" aria-label={label} className="anim-overlay fixed inset-0 z-[60] flex flex-col items-center justify-between bg-neutral-950 p-6 text-white">
      {/* La vidéo distante porte aussi le son d'un appel vocal. */}
      <video ref={remoteView} autoPlay playsInline className={call.video && call.state === "live" ? "absolute inset-0 h-full w-full object-cover" : "sr-only"} />
      <div className="relative mt-10 flex flex-col items-center gap-2 text-center">
        {!(call.video && call.state === "live") && peer && <Avatar account={peer} size="w-28 h-28 text-4xl" />}
        <strong className="text-xl">{peer?.name || "Compte"}</strong>
        <span role="status" className="text-sm text-white/70">{label}</span>
      </div>
      {call.video && !incoming && <video ref={localView} autoPlay playsInline muted className="absolute bottom-28 right-4 h-40 w-28 rounded-2xl bg-black object-cover" />}
      <div className="relative mb-6 flex gap-6">
        {!incoming && <button type="button" onClick={() => toggle("audio", muted, setMuted)} aria-label={muted ? "Réactiver le micro" : "Couper le micro"} className={`${round} ${muted ? "bg-white text-black" : "bg-white/20"}`}>{muted ? <MicOff /> : <Mic />}</button>}
        {!incoming && call.video && <button type="button" onClick={() => toggle("video", hidden, setHidden)} aria-label={hidden ? "Réactiver la caméra" : "Couper la caméra"} className={`${round} ${hidden ? "bg-white text-black" : "bg-white/20"}`}>{hidden ? <VideoOff /> : <Video />}</button>}
        {incoming && <button type="button" onClick={answer} aria-label="Répondre" className={`${round} bg-green-600`}>{call.video ? <Video /> : <Phone />}</button>}
        <button type="button" onClick={() => hangUp(incoming ? "declined" : "ended")} aria-label={incoming ? "Refuser" : "Raccrocher"} className={`${round} bg-red-600`}><PhoneOff /></button>
      </div>
    </div>
  );
}
