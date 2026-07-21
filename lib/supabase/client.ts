import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return { client: null, error: "Falta la configuración de Supabase. Agrega las variables públicas en .env.local." };
  client ??= createClient(url, key);
  return { client, error: null };
}
