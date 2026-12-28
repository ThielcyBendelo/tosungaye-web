// Comptes gardés sur cet appareil, pour passer de l'un à l'autre sans ressaisir le mot de passe.
// Se déconnecter retire le compte de la liste.
import { createClient } from "@supabase/supabase-js";
import { supabase, supabaseKey, supabaseUrl } from "./supabase";

const KEY = "ty_comptes";
let current = null;

export const savedAccounts = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

const store = (list) => localStorage.setItem(KEY, JSON.stringify(list.slice(0, 5)));
export const forgetAccount = (id) => store(savedAccounts().filter((a) => a.id !== id));

const remember = (session) => {
  const { user } = session;
  const old = savedAccounts().find((a) => a.id === user.id);
  const entry = {
    id: user.id,
    email: user.email,
    name: old?.name || user.user_metadata?.display_name || user.user_metadata?.full_name || user.email,
    avatar: old?.avatar || null,
    access_token: session.access_token,
    refresh_token: session.refresh_token,
  };
  store([entry, ...savedAccounts().filter((a) => a.id !== user.id)]);
};

// Nom et photo du profil public, affichés dans la liste.
export const describeAccount = (profile) =>
  store(savedAccounts().map((a) => (a.id === profile.id ? { ...a, name: profile.name, avatar: profile.avatar } : a)));

// Les jetons changent régulièrement : on garde toujours les derniers.
export function watchAccounts() {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    if (session) {
      current = session.user.id;
      remember(session);
    } else if (event === "SIGNED_OUT" && current) {
      forgetAccount(current);
      current = null;
    }
  });
  return () => data.subscription.unsubscribe();
}

export async function switchTo(id) {
  const account = savedAccounts().find((a) => a.id === id);
  if (!account) throw new Error("Compte introuvable.");
  // Vérifié avec un client séparé : un jeton périmé ne ferme pas la session en cours.
  const probe = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "ty-bascule" } });
  const { data, error } = await probe.auth.refreshSession({ refresh_token: account.refresh_token });
  if (error || !data.session) {
    if (error?.status >= 400 && error.status < 500) forgetAccount(id);
    throw new Error("Session expirée : reconnectez-vous à ce compte.");
  }
  remember(data.session);
  const result = await supabase.auth.setSession(data.session);
  if (result.error) throw result.error;
}

// « local » : la session de cet appareil seulement, les autres appareils restent connectés.
export const signOut = () => supabase.auth.signOut({ scope: "local" });
