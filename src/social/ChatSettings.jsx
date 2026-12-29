// Réglages de la messagerie.
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Bell, CheckCheck, ListChecks, Lock, Radio, ShieldCheck, Users } from "lucide-react";
import Sheet from "./Sheet";
import { NOTIFS } from "./useInbox";

const row = "flex w-full items-center gap-3 border-b border-neutral-100 py-3 text-left text-sm font-semibold";

const Toggle = ({ icon, label, hint, checked, onChange }) => {
  const Icon = icon;
  return (
    <label className={row}>
      <Icon size={19} className="shrink-0 text-emerald-600" />
      <span className="flex-1">{label}<span className="block text-xs font-normal text-neutral-500">{hint}</span></span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-emerald-600" />
    </label>
  );
};

export default function ChatSettings({ social, inbox, onSelect, onReadAll, onAccounts, onClose }) {
  const [alerts, setAlerts] = useState(() => localStorage.getItem(NOTIFS) === "1" && window.Notification?.permission === "granted");

  const toggleAlerts = async (on) => {
    if (on) {
      if (!window.Notification) return toast.error("Ce navigateur ne gère pas les notifications.");
      if ((await window.Notification.requestPermission()) !== "granted") return toast.error("Autorisez les notifications dans le navigateur.");
    }
    localStorage.setItem(NOTIFS, on ? "1" : "0");
    setAlerts(on);
  };

  return (
    <Sheet title="Réglages de la messagerie" onClose={onClose}>
      <Toggle icon={Radio} label="Statut en ligne" hint="Visible par vos ami(e)s seulement" checked={inbox.visible} onChange={(on) => inbox.touch(on)} />
      <Toggle icon={Bell} label="Notifications" hint="Quand l'application est ouverte en arrière-plan" checked={alerts} onChange={toggleAlerts} />
      <Toggle icon={Lock} label="Compte privé" hint="Vos publications réservées à vos abonnés" checked={!!social.me.isPrivate} onChange={(on) => social.updateMe({ isPrivate: on })} />
      <button type="button" className={row} onClick={onSelect}><ListChecks size={19} /> Sélectionner plusieurs conversations</button>
      <button type="button" className={row} onClick={onReadAll}><CheckCheck size={19} /> Tout marquer comme lu</button>
      <button type="button" className={row} onClick={onAccounts}><Users size={19} /> Gestion des comptes</button>
      <Link to="/confidentialite" className={row}><ShieldCheck size={19} /> Confidentialité</Link>
    </Sheet>
  );
}
