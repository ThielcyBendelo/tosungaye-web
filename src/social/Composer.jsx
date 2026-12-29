// Barre de saisie : photo, galerie, message vocal, emojis et envoi.
import { useEffect, useRef, useState } from "react";
import { Camera, Image, Mic, Send, Smile, ThumbsUp, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { explain } from "../site/api";
import { useOnline } from "./chat-utils";
import { compress } from "./images";

const EMOJIS = ["😀", "😂", "🥰", "😍", "😊", "😉", "😢", "😭", "😮", "😡", "🤔", "🙏", "👍", "👎", "👏", "🙌", "💪", "🤝", "❤️", "💚", "💔", "🔥", "🎉", "✨"];
const icon = "shrink-0 rounded-full p-2 text-blue-600 disabled:opacity-40";

export default function Composer({ media = false, onText, onFile }) {
  const [text, setText] = useState("");
  const [emojis, setEmojis] = useState(false);
  const [busy, setBusy] = useState(false);
  const [seconds, setSeconds] = useState(null); // null : aucun enregistrement
  const recorder = useRef(null);
  const camera = useRef(null);
  const gallery = useRef(null);
  const online = useOnline();
  const recording = seconds !== null;

  useEffect(() => {
    if (!recording) return undefined;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);
  // Cinq minutes au maximum.
  useEffect(() => {
    if (seconds >= 300) recorder.current?.stop();
  }, [seconds]);
  // Quitter la discussion coupe le micro sans rien envoyer.
  useEffect(() => () => {
    const current = recorder.current;
    if (current?.state === "recording") {
      current.cancelled = true;
      current.stop();
    }
  }, []);

  const attempt = async (action) => {
    setBusy(true);
    try {
      await action();
      return true;
    } catch (error) {
      toast.error(explain(error));
      return false;
    } finally {
      setBusy(false);
    }
  };
  const submit = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body) return;
    setText("");
    setEmojis(false);
    if (!(await attempt(() => onText(body)))) setText(body);
  };
  const pick = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (file) await attempt(async () => onFile(await compress(file)));
  };
  const record = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const next = new MediaRecorder(stream);
      const chunks = [];
      next.ondataavailable = (e) => chunks.push(e.data);
      next.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setSeconds(null);
        if (next.cancelled) return;
        const type = next.mimeType.split(";")[0] || "audio/webm";
        attempt(() => onFile(new File(chunks, "vocal", { type })));
      };
      next.start();
      recorder.current = next;
      setSeconds(0);
    } catch {
      toast.error("Micro indisponible : autorisez-le dans le navigateur.");
    }
  };
  const cancel = () => {
    recorder.current.cancelled = true;
    recorder.current.stop();
  };

  if (recording) {
    return (
      <div className="flex items-center gap-3 border-t border-neutral-200 p-2">
        <button type="button" onClick={cancel} aria-label="Annuler l'enregistrement" className="p-2 text-red-600"><Trash2 size={20} /></button>
        <p role="status" className="flex flex-1 items-center gap-2 text-sm font-bold"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-600" /> Enregistrement {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</p>
        <button type="button" onClick={() => recorder.current.stop()} disabled={!online} aria-label="Envoyer le message vocal" className="rounded-full bg-blue-600 p-2.5 text-white disabled:opacity-40"><Send size={18} /></button>
      </div>
    );
  }

  return (
    <div className="border-t border-neutral-200">
      {emojis && (
        <div className="grid grid-cols-8 gap-1 p-2">
          {EMOJIS.map((e) => <button key={e} type="button" onClick={() => setText((t) => t + e)} className="rounded-lg py-1 text-2xl hover:bg-neutral-100">{e}</button>)}
        </div>
      )}
      <form onSubmit={submit} className="flex items-center gap-0.5 p-2">
        {media && !text && (
          <>
            <button type="button" onClick={() => camera.current.click()} disabled={busy || !online} aria-label="Prendre une photo ou une vidéo" className={icon}><Camera size={21} /></button>
            <button type="button" onClick={() => gallery.current.click()} disabled={busy || !online} aria-label="Envoyer depuis la galerie" className={icon}><Image size={21} /></button>
            <button type="button" onClick={record} disabled={busy || !online} aria-label="Enregistrer un message vocal" className={icon}><Mic size={21} /></button>
            <input ref={camera} type="file" accept="image/*,video/*" capture="environment" onChange={pick} className="hidden" />
            <input ref={gallery} type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime" onChange={pick} className="hidden" aria-label="Fichier à envoyer" />
          </>
        )}
        <span className="flex min-w-0 flex-1 items-center rounded-full bg-neutral-100 pl-4 pr-1">
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} placeholder={busy ? "Envoi…" : "Aa"} aria-label="Votre message" className="w-full min-w-0 bg-transparent py-2 outline-none" />
          <button type="button" onClick={() => setEmojis((v) => !v)} aria-pressed={emojis} aria-label="Emojis et autocollants" className={icon}><Smile size={20} /></button>
        </span>
        {text.trim()
          ? <button type="submit" disabled={busy || !online} aria-label="Envoyer" className={icon}><Send size={22} /></button>
          : <button type="button" onClick={() => attempt(() => onText("👍"))} disabled={busy || !online} aria-label="Envoyer un pouce levé" className={icon}><ThumbsUp size={22} /></button>}
      </form>
    </div>
  );
}
