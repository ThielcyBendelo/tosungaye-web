// Accès aux données du site (Supabase) et au serveur de paiement.
import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
export const CATEGORIES = ["Santé", "Éducation", "Urgence", "Entrepreneuriat", "Communauté"];
const COLS = "id,owner_id,beneficiary_name,city,category,title,story,institution_name,target_amount,current_amount,currency,status,cover_url,rejection_reason,created_at,posts(media_url,media_type)";

export const money = (value, currency) => `${Number(value || 0).toLocaleString("fr-FR")} ${currency}`;
export const day = (value) => new Date(value).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export const toCampaign = (c) => ({
  ...c,
  // Photo de couverture du formulaire, sinon le média de la publication.
  media: c.cover_url ? { type: "image", url: c.cover_url } : c.posts?.[0] ? { type: c.posts[0].media_type, url: c.posts[0].media_url } : null,
  targetAmount: Number(c.target_amount),
  currentAmount: Number(c.current_amount),
  verified: c.status === "verified",
});

// Traduit les erreurs techniques en phrases compréhensibles.
export const explain = (error) => {
  if (!error) return "";
  if (/PGRST20[25]|does not exist|schema cache/i.test(`${error.code} ${error.message}`))
    return "La base de données n'est pas encore installée.";
  if (/org_verified_publish/.test(error.message)) return "Votre organisation doit d'abord être validée (page « Vérification de l'organisation »).";
  if (/fetch|network/i.test(error.message)) return "Connexion impossible. Vérifiez votre réseau.";
  return error.message;
};

export const run = async (query) => {
  if (!supabase) throw new Error("La base de données n'est pas configurée (fichier .env).");
  const { data, error } = await query();
  if (error) throw error;
  return data;
};

// Charge des données et expose { data, error, loading, reload }.
export function useQuery(query, deps = []) {
  const [state, setState] = useState({ loading: true });
  const load = useCallback(() => run(query).then(
    (data) => setState({ data, loading: false }),
    (error) => setState({ error: explain(error), loading: false })
  ), deps); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}

export function useSession() {
  const [session, setSession] = useState(supabase ? undefined : null);
  useEffect(() => {
    if (!supabase) return undefined;
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);
  return session; // undefined : en cours de vérification
}

export const listCampaigns = () => supabase.from("campaigns").select(COLS).eq("status", "verified").order("created_at", { ascending: false }).limit(200);
export const getCampaign = (id) => () => supabase.from("campaigns").select(COLS).eq("id", id).maybeSingle();
export const myCampaigns = (uid) => () => supabase.from("campaigns").select(COLS).eq("owner_id", uid).order("created_at", { ascending: false });

export const uploadFile = async (bucket, uid, file) => {
  const path = `${uid}/${Date.now()}-${file.name.replace(/[^\w.-]+/g, "_")}`;
  await run(() => supabase.storage.from(bucket).upload(path, file, { contentType: file.type }));
  return path;
};
export const publicUrl = (path) => supabase.storage.from("media").getPublicUrl(path).data.publicUrl;

export async function startDonation(body) {
  const session = supabase ? (await supabase.auth.getSession()).data.session : null;
  let response;
  try {
    response = await fetch(`${API_URL}/api/donate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(session && { Authorization: `Bearer ${session.access_token}` }) },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Le service de paiement est injoignable. Aucun montant n'a été débité.");
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.reference) throw new Error(result.error || "Le paiement n'a pas pu être lancé.");
  return result;
}

export async function donationStatus(reference) {
  const response = await fetch(`${API_URL}/api/donations/${encodeURIComponent(reference)}/status`);
  if (!response.ok) throw new Error("Vérification impossible");
  return (await response.json()).status;
}
