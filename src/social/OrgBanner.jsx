// Rappel affiché à une organisation tant que son dossier n'est pas validé.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { supabase } from "../lib/supabase";
import { CODES } from "../site/orgs";

export default function OrgBanner({ uid }) {
  const [org, setOrg] = useState(null);
  useEffect(() => {
    // Sans 011_organisations.sql, la table n'existe pas : rien à afficher.
    supabase.from("organisations").select("status,return_code").eq("user_id", uid).maybeSingle().then(({ data }) => setOrg(data));
  }, [uid]);
  if (!org || org.status === "verified") return null;
  return (
    <Link to="/organisation" className="m-3 flex items-center gap-3 rounded-2xl border border-amber-500 bg-surface p-3 text-sm">
      <ShieldAlert size={20} className="shrink-0 text-amber-600" />
      <span><strong className="block">{CODES[org.return_code]}</strong><span className="text-xs text-neutral-500">Profil privé en attendant. Voir mon dossier.</span></span>
    </Link>
  );
}
