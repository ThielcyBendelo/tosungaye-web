// Réglages d'une discussion : thème, pseudo, fichiers partagés, blocage.
import { Link } from "react-router-dom";
import { Ban, Flag, Trash2, User } from "lucide-react";
import { toast } from "react-toastify";
import { supabase } from "../lib/supabase";
import { explain, run } from "../site/api";
import { Media } from "./ChatBits";
import { THEMES } from "./chat-utils";
import Sheet from "./Sheet";

const row = "flex w-full items-center gap-3 border-b border-neutral-100 py-3 text-left text-sm font-semibold";
const Title = ({ children }) => <h3 className="pb-2 pt-4 text-xs font-bold uppercase text-neutral-500">{children}</h3>;

export default function ChatDetails({ social, inbox, partner, thread, prefs, onPrefs, onDelete, onClose }) {
  const files = thread.filter((m) => m.media_path).slice(0, 30);
  const blocked = inbox.blocked.includes(partner.id);

  const block = async () => {
    if (!inbox.rich) return toast.info("Blocage : exécutez d'abord 010_discussion.sql dans Supabase.");
    if (!blocked && !window.confirm(`Bloquer ${partner.name} ? Vous ne pourrez plus vous écrire ni vous appeler, et vos abonnements seront retirés.`)) return;
    try {
      await run(() => blocked
        ? supabase.from("blocks").delete().match({ blocker_id: social.me.id, blocked_id: partner.id })
        : supabase.from("blocks").insert({ blocker_id: social.me.id, blocked_id: partner.id }));
      await inbox.reload();
      onClose();
    } catch (error) {
      toast.error(explain(error));
    }
  };

  const report = async () => {
    const reason = window.prompt("Pourquoi signalez-vous ce compte ? L'équipe ne lit pas vos messages : décrivez ce qui s'est passé.");
    if (!reason?.trim()) return;
    try {
      await run(() => supabase.from("user_reports").insert({ reporter_id: social.me.id, target_id: partner.id, reason: reason.trim().slice(0, 300) }));
      toast.success("Signalement envoyé à l'équipe");
    } catch (error) {
      toast.error(error.code === "23505" ? "Vous avez déjà signalé ce compte." : explain(error));
    }
  };

  return (
    <Sheet title={partner.name} onClose={onClose}>
      <Link to={`/profil/${partner.id}`} className={row}><User size={19} /> Voir le profil</Link>
      <label className="block pt-3 text-xs font-bold uppercase text-neutral-500">
        Pseudo (visible par vous seulement)
        <input defaultValue={prefs.nickname || ""} onChange={(e) => onPrefs({ nickname: e.target.value.trim() })} maxLength={40} placeholder={partner.name} className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2.5 text-sm font-normal normal-case" />
      </label>
      <Title>Couleur de vos bulles</Title>
      <div className="flex gap-3">
        {Object.entries(THEMES).map(([name, color]) => (
          <button key={name} type="button" aria-label={`Thème ${name}`} aria-pressed={(prefs.theme || "bleu") === name} onClick={() => onPrefs({ theme: name })} className={`h-9 w-9 rounded-full ${color} ${(prefs.theme || "bleu") === name ? "ring-2 ring-offset-2 ring-neutral-500" : ""}`} />
        ))}
      </div>
      <Title>Fichiers partagés</Title>
      {files.length
        ? <div className="flex flex-col items-start gap-2">{files.map((m) => <Media key={m.id} path={m.media_path} type={m.media_type} />)}</div>
        : <p className="text-sm text-neutral-500">Aucune photo, vidéo ni message vocal.</p>}
      <div className="pt-3">
        <button type="button" onClick={report} className={`${row} text-red-600`}><Flag size={19} /> Signaler</button>
        <button type="button" onClick={block} className={`${row} text-red-600`}><Ban size={19} /> {blocked ? "Débloquer" : "Bloquer"}</button>
        <button type="button" onClick={() => window.confirm("Supprimer cette conversation de votre liste ?") && onDelete()} className={`${row} text-red-600`}><Trash2 size={19} /> Supprimer la conversation</button>
      </div>
    </Sheet>
  );
}
