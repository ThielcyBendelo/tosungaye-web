// Vérification en deux étapes et connexion Google.
import { useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { toast } from "react-toastify";
import { supabase, supabaseKey, supabaseUrl } from "../lib/supabase";

const STRONG = ["otp", "magiclink", "oauth", "recovery", "email/signup"];
export const back = (path) => `${window.location.origin}${path}`;

export const twoStepRequired = async () => {
  if (!supabase) return false;
  const { data } = await supabase.rpc("two_step_required");
  return data === true;
};

// Vérifie le mot de passe avec un client séparé, sans ouvrir de session.
export const checkPassword = async (email, password) => {
  const probe = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "ty-verification" } });
  const { error } = await probe.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await probe.auth.signOut({ scope: "local" });
};

export const sendCode = async (email) => {
  const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: back("/profil") } });
  if (error) throw error;
};

export async function google() {
  if (!supabase) throw new Error("La base de données n'est pas configurée (fichier .env).");
  const settings = await fetch(`${supabaseUrl}/auth/v1/settings`, { headers: { apikey: supabaseKey } }).then((r) => r.json());
  if (!settings.external?.google) throw new Error("La connexion Google n'est pas encore activée dans Supabase (Authentication → Providers → Google).");
  const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back("/profil") } });
  if (error) throw error;
}

const methods = (token) => {
  try {
    return JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).amr?.map((a) => a.method) || [];
  } catch {
    return [];
  }
};

// Ferme une session ouverte par mot de passe seul quand le code est obligatoire.
export function useTwoStepGuard() {
  useEffect(() => {
    if (!supabase) return undefined;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session || methods(session.access_token).some((m) => STRONG.includes(m))) return;
      // Différé : Supabase interdit un appel direct depuis cet écouteur.
      setTimeout(async () => {
        if (await twoStepRequired()) {
          await supabase.auth.signOut();
          toast.info("Reconnectez-vous avec le code envoyé par e-mail.", { toastId: "deux-etapes" });
        }
      });
    });
    return () => data.subscription.unsubscribe();
  }, []);
}
