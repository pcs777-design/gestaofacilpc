import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | undefined;

/**
 * Inicialização sob demanda, para não afetar as telas nem executar durante SSR.
 * Chame em um evento ou efeito no navegador, nunca em um loader do servidor.
 * Utilize somente a chave pública anon; nenhuma chave administrativa é permitida.
 */
export function getSupabaseClient(): SupabaseClient {
  if (typeof window === "undefined") {
    throw new Error("O cliente público do Supabase deve ser usado no navegador.");
  }

  if (browserClient) return browserClient;

  const supabaseUrl = (import.meta.env["VITE_SUPABASE_URL"] as string | undefined)?.trim();
  const supabaseAnonKey = (import.meta.env["VITE_SUPABASE_ANON_KEY"] as string | undefined)?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY para conectar ao Supabase.",
    );
  }

  browserClient = createClient(supabaseUrl, supabaseAnonKey, {
    // Autenticação será implementada em uma etapa posterior.
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return browserClient;
}
