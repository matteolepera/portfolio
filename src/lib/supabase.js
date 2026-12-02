import { PostgrestClient } from "@supabase/postgrest-js";

const url = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, "");
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  console.error(
    "Supabase non configurato: controlla VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY in .env.local",
  );
}

// Il sito legge soltanto dal database: basta il client della Data API (PostgREST),
// senza auth, realtime e storage del client completo.
// Senza configurazione il client non esiste: le sezioni che leggono dal database mostreranno l'errore
export const supabase =
  url && key
    ? new PostgrestClient(`${url}/rest/v1`, { headers: { apikey: key } })
    : null;
