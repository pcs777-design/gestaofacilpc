import { createClient } from "@supabase/supabase-js";

const supabaseUrl: string | undefined = import.meta.env["VITE_SUPABASE_URL"];
const supabaseAnonKey: string | undefined = import.meta.env["VITE_SUPABASE_ANON_KEY"];

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY para conectar ao Supabase.",
  );
}

/**
 * Cliente público do Supabase para uso no navegador.
 * Não utilize service_role neste módulo: essa chave nunca deve chegar ao frontend.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
