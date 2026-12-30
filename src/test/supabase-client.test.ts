import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { createClient } = vi.hoisted(() => ({ createClient: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({ createClient }));

beforeEach(() => {
  vi.resetModules();
  createClient.mockReset();
  vi.stubEnv("VITE_SUPABASE_URL", "");
  vi.stubEnv("VITE_SUPABASE_ANON_KEY", "");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Configuração inicial do Supabase", () => {
  it("permite importar sem configuração e informa as variáveis ausentes ao usar", async () => {
    const { getSupabaseClient } = await import("@/lib/supabase");
    expect(createClient).not.toHaveBeenCalled();
    expect(() => getSupabaseClient()).toThrow("Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY");
  });

  it("usa as variáveis públicas e reutiliza o cliente sem habilitar autenticação", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("VITE_SUPABASE_ANON_KEY", "anon-test-only");
    const client = {};
    createClient.mockReturnValue(client);
    const { getSupabaseClient } = await import("@/lib/supabase");
    expect(getSupabaseClient()).toBe(client);
    expect(getSupabaseClient()).toBe(client);
    expect(createClient).toHaveBeenCalledExactlyOnceWith(
      "https://example.supabase.co", "anon-test-only",
      { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } },
    );
  });

  it("não cria um cliente compartilhado no servidor", async () => {
    vi.stubGlobal("window", undefined);
    const { getSupabaseClient } = await import("@/lib/supabase");
    expect(() => getSupabaseClient()).toThrow("deve ser usado no navegador");
    expect(createClient).not.toHaveBeenCalled();
  });
});