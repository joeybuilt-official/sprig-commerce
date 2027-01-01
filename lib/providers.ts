import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { maskConfig, mergeConfig } from "./mask";

/**
 * Server-side provider configuration.
 *
 * Never import this module from a client component: it holds the service-role
 * client, and a bundle that pulls it in hands the browser the key that reads
 * every secret in the database.
 */

export type ProviderName = "stripe" | "resend" | "easypost" | "smtp";
export type ProviderEnv = "test" | "live";

export const ORGANIZATION_ID =
  process.env.SPRIG_ORGANIZATION_ID || "11111111-1111-1111-1111-111111111111";

export type ProviderConfigRow = {
  id: string;
  provider: ProviderName;
  environment: ProviderEnv;
  label: string;
  is_active: boolean;
  updated_at: string | null;
  config: Record<string, unknown>;
};

export function supabaseAdmin(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase service credentials are not configured");
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Rows the admin page may display: every secret replaced by its mask. */
export async function listProviderConfigsMasked(): Promise<ProviderConfigRow[]> {
  const { data, error } = await supabaseAdmin()
    .from("organization_provider_configs")
    .select("id, provider, environment, label, is_active, updated_at, config")
    .eq("organization_id", ORGANIZATION_ID)
    .order("provider", { ascending: true })
    .order("environment", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => ({
    ...(row as ProviderConfigRow),
    config: maskConfig((row as ProviderConfigRow).config ?? {}),
  }));
}

/** Server-only: the real config, used by checkout and mail. Never return this to a browser. */
export async function getProviderConfig(
  provider: ProviderName,
  environment: ProviderEnv = "live",
  label = "default"
): Promise<Record<string, unknown> | null> {
  const { data, error } = await supabaseAdmin()
    .from("organization_provider_configs")
    .select("config")
    .eq("organization_id", ORGANIZATION_ID)
    .eq("provider", provider)
    .eq("environment", environment)
    .eq("label", label)
    .eq("is_active", true)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data?.config as Record<string, unknown>) ?? null;
}

export type SaveResult = {
  ok: boolean;
  errors: string[];
  row?: ProviderConfigRow;
};

function validate(
  provider: ProviderName,
  environment: ProviderEnv,
  config: Record<string, unknown>
): string[] {
  const errors: string[] = [];
  const str = (k: string) => (typeof config[k] === "string" ? (config[k] as string).trim() : "");

  if (provider === "stripe") {
    const secret = str("secret_key");
    const publishable = str("publishable_key");
    const webhook = str("webhook_secret");
    if (secret && !/^(sk|rk)_(test|live)_/.test(secret)) {
      errors.push("Stripe secret key must start with sk_test_ / sk_live_ (or rk_ for restricted keys).");
    }
    if (secret && environment === "live" && !secret.startsWith("sk_live_") && !secret.startsWith("rk_live_")) {
      errors.push("This row is marked live but the key is a test key. Save test keys in the test row.");
    }
    if (secret && environment === "test" && !secret.startsWith("sk_test_") && !secret.startsWith("rk_test_")) {
      errors.push("This row is marked test but the key is a live key. Save live keys in the live row.");
    }
    if (publishable && !/^pk_(test|live)_/.test(publishable)) {
      errors.push("Stripe publishable key must start with pk_test_ or pk_live_.");
    }
    if (webhook && !webhook.startsWith("whsec_")) {
      errors.push("Stripe webhook signing secret must start with whsec_.");
    }
  }

  if (provider === "resend") {
    const apiKey = str("api_key");
    const fromEmail = str("from_email");
    if (apiKey && !apiKey.startsWith("re_")) {
      errors.push("Resend API key must start with re_.");
    }
    if (fromEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fromEmail)) {
      errors.push("From email must be a valid address.");
    }
  }

  return errors;
}

/**
 * Upsert one (org, provider, environment, label) row.
 * Submitted secrets that are empty or still masked keep the stored value.
 */
export async function saveProviderConfig(input: {
  provider: ProviderName;
  environment: ProviderEnv;
  label?: string;
  config: Record<string, unknown>;
  is_active?: boolean;
}): Promise<SaveResult> {
  const label = (input.label || "default").trim();
  const sb = supabaseAdmin();

  const { data: existing, error: readError } = await sb
    .from("organization_provider_configs")
    .select("config")
    .eq("organization_id", ORGANIZATION_ID)
    .eq("provider", input.provider)
    .eq("environment", input.environment)
    .eq("label", label)
    .maybeSingle();
  if (readError) return { ok: false, errors: [readError.message] };

  const merged = mergeConfig(
    (existing?.config as Record<string, unknown>) ?? {},
    input.config ?? {}
  );

  const errors = validate(input.provider, input.environment, merged);
  if (errors.length > 0) return { ok: false, errors };

  const { data, error } = await sb
    .from("organization_provider_configs")
    .upsert(
      {
        organization_id: ORGANIZATION_ID,
        provider: input.provider,
        environment: input.environment,
        label,
        config: merged,
        is_active: input.is_active ?? true,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "organization_id,provider,environment,label" }
    )
    .select("id, provider, environment, label, is_active, updated_at, config")
    .single();
  if (error) return { ok: false, errors: [error.message] };

  const row = data as ProviderConfigRow;
  return { ok: true, errors: [], row: { ...row, config: maskConfig(row.config ?? {}) } };
}
