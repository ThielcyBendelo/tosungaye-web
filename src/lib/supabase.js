import { createClient } from "@supabase/supabase-js";

// Clé publique uniquement (anon ou publishable), jamais service_role.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// null tant que .env n'est pas rempli : le site reste en mode démonstration.
export const supabaseUrl = url;
export const supabaseKey = key;
export const supabase = url && key ? createClient(url, key) : null;
