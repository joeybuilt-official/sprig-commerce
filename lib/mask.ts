/**
 * Pure helpers for masking provider secrets before they leave the server.
 * No imports on purpose: this module is used by API routes and by tests.
 */

const SECRET_KEY_NAMES = /(secret|api_key|apikey|password|pass|token|webhook|private)/i;
const SECRET_VALUE_PREFIXES = /^(sk_|rk_|whsec_|re_|EZAK|EZPK)/;

/** A value is masked when its field name or its own shape says "secret". */
export function isSecretField(key: string, value: string): boolean {
  return SECRET_KEY_NAMES.test(key) || SECRET_VALUE_PREFIXES.test(value);
}

/** `sk_test_51Habc...wxyz` becomes `••••••••wxyz`. Short values collapse fully. */
export function maskSecret(value: string): string {
  if (!value) return "";
  const tail = value.length >= 8 ? value.slice(-4) : "";
  return tail ? `••••••••${tail}` : "••••••••";
}

/** True when the browser is showing back a mask instead of a real new value. */
export function isMasked(value: string): boolean {
  return value.startsWith("••");
}

/**
 * Mask every secret-looking value in a provider config object, leaving
 * non-secret settings (from_email, from_name, label) readable.
 */
export function maskConfig(config: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(config ?? {})) {
    if (typeof value === "string" && value !== "" && isSecretField(key, value)) {
      out[key] = maskSecret(value);
    } else {
      out[key] = value;
    }
  }
  return out;
}

/**
 * Merge a submitted config onto the stored one:
 * - a masked or empty submission keeps the stored value (the user did not retype it)
 * - an untouched field is never overwritten with ""
 */
export function mergeConfig(
  stored: Record<string, unknown>,
  submitted: Record<string, unknown>
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...(stored ?? {}) };
  for (const [key, raw] of Object.entries(submitted ?? {})) {
    const value = typeof raw === "string" ? raw.trim() : raw;
    if (value === undefined || value === null) continue;
    if (typeof value === "string" && (value === "" || isMasked(value))) continue;
    out[key] = value;
  }
  return out;
}
