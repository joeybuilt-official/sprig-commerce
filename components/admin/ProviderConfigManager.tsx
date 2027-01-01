"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ProviderName = "stripe" | "resend";
type ProviderEnv = "test" | "live";

type Row = {
  id: string;
  provider: string;
  environment: string;
  label: string;
  is_active: boolean;
  updated_at: string | null;
  config: Record<string, unknown>;
};

type Field = {
  key: string;
  label: string;
  placeholder: string;
  hint: string;
  secret: boolean;
};

const PROVIDERS: { name: ProviderName; title: string; blurb: string; fields: Field[] }[] = [
  {
    name: "stripe",
    title: "Stripe",
    blurb: "Card payments and Checkout Sessions.",
    fields: [
      {
        key: "secret_key",
        label: "Secret key",
        placeholder: "sk_test_…",
        hint: "Stripe → Developers → API keys. Used server-side only.",
        secret: true,
      },
      {
        key: "publishable_key",
        label: "Publishable key",
        placeholder: "pk_test_…",
        hint: "Safe to expose; the browser needs it for Stripe.js.",
        secret: false,
      },
      {
        key: "webhook_secret",
        label: "Webhook signing secret",
        placeholder: "whsec_…",
        hint: "From the webhook endpoint you point at /api/webhooks/stripe.",
        secret: true,
      },
    ],
  },
  {
    name: "resend",
    title: "Resend",
    blurb: "Order confirmation and supplier emails.",
    fields: [
      {
        key: "api_key",
        label: "API key",
        placeholder: "re_…",
        hint: "Resend → API Keys. Used server-side only.",
        secret: true,
      },
      {
        key: "from_email",
        label: "From address",
        placeholder: "hello@navabloom.com",
        hint: "Must be on a domain verified in Resend.",
        secret: false,
      },
      {
        key: "from_name",
        label: "From name",
        placeholder: "Nava Bloom",
        hint: "Shown as the sender name.",
        secret: false,
      },
    ],
  },
];

function statusFor(rows: Row[], provider: ProviderName, environment: ProviderEnv) {
  const row = rows.find((r) => r.provider === provider && r.environment === environment);
  if (!row) return { row: null, saved: false };
  const filled = Object.values(row.config ?? {}).some(
    (value) => typeof value === "string" && value.length > 0
  );
  return { row, saved: filled };
}

export function ProviderConfigManager() {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>([]);
  const [provider, setProvider] = useState<ProviderName>("stripe");
  const [environment, setEnvironment] = useState<ProviderEnv>("test");
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/providers", { cache: "no-store" });
      if (!res.ok) {
        setError(res.status === 401 ? "Your session expired — sign in again." : "Could not load keys.");
        setLoading(false);
        return;
      }
      const data = (await res.json()) as { configs: Row[] };
      setRows(data.configs ?? []);
      setError(null);
    } catch {
      setError("Could not load keys.");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    setValues({});
    setNotice(null);
    setError(null);
  }, [provider, environment]);

  const active = PROVIDERS.find((p) => p.name === provider)!;
  const status = statusFor(rows, provider, environment);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setNotice(null);

    const payload: Record<string, string> = {};
    for (const field of active.fields) {
      const value = (values[field.key] ?? "").trim();
      if (value.length > 0) payload[field.key] = value;
    }

    try {
      const res = await fetch("/api/admin/providers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, environment, label: "default", config: payload }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not save.");
        setSaving(false);
        return;
      }
      setValues({});
      setNotice(
        `${active.title} ${environment} keys saved. Only the last four characters are shown from now on.`
      );
      await load();
      router.refresh();
    } catch {
      setError("Network error — nothing was saved.");
    }
    setSaving(false);
  }

  async function signOut() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-lg border border-stone-200 bg-white p-1">
          {PROVIDERS.map((p) => {
            const isActive = p.name === provider;
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => setProvider(p.name)}
                className={`rounded-md px-4 py-1.5 text-sm font-medium transition ${
                  isActive ? "bg-[#4A6741] text-white" : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                {p.title}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={signOut}
          className="text-sm text-stone-500 underline-offset-4 hover:underline"
        >
          Sign out
        </button>
      </div>

      <div className="rounded-lg border border-stone-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 px-6 py-4">
          <div>
            <h2 className="font-heading text-xl text-stone-900">{active.title}</h2>
            <p className="text-sm text-stone-500">{active.blurb}</p>
          </div>
          <div className="flex items-center gap-1 rounded-md border border-stone-200 p-1">
            {(["test", "live"] as ProviderEnv[]).map((env) => {
              const isActive = env === environment;
              const envStatus = statusFor(rows, provider, env);
              return (
                <button
                  key={env}
                  type="button"
                  onClick={() => setEnvironment(env)}
                  className={`flex items-center gap-2 rounded px-3 py-1 text-xs font-medium uppercase tracking-wide transition ${
                    isActive ? "bg-stone-900 text-white" : "text-stone-500 hover:bg-stone-100"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`h-1.5 w-1.5 rounded-full ${
                      envStatus.saved ? "bg-emerald-400" : "bg-stone-400"
                    }`}
                  />
                  {env}
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={save} className="space-y-5 px-6 py-6">
          {loading ? <p className="text-sm text-stone-500">Loading saved keys…</p> : null}

          {active.fields.map((field) => {
            const stored = status.row?.config?.[field.key];
            const storedText = typeof stored === "string" ? stored : "";
            return (
              <div key={field.key}>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor={`field-${field.key}`}
                    className="text-sm font-medium text-stone-600"
                  >
                    {field.label}
                  </label>
                  {storedText ? (
                    <span className="font-mono text-xs text-stone-500">
                      saved: {field.secret ? storedText : storedText}
                    </span>
                  ) : (
                    <span className="text-xs text-stone-400">not set</span>
                  )}
                </div>
                <input
                  id={`field-${field.key}`}
                  type={field.secret ? "password" : "text"}
                  autoComplete="off"
                  spellCheck={false}
                  value={values[field.key] ?? ""}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, [field.key]: event.target.value }))
                  }
                  placeholder={storedText ? "Leave blank to keep the saved value" : field.placeholder}
                  className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2 font-mono text-sm text-stone-900 outline-none focus:border-[#4A6741]"
                />
                <p className="mt-1.5 text-xs text-stone-500">{field.hint}</p>
              </div>
            );
          })}

          {error ? (
            <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </p>
          ) : null}
          {notice ? (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              {notice}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={saving || Object.values(values).every((v) => v.trim().length === 0)}
              className="rounded-lg bg-[#4A6741] px-5 py-2.5 font-medium text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {saving ? "Saving…" : `Save ${active.title} ${environment} keys`}
            </button>
            <p className="text-xs text-stone-500">
              {status.saved
                ? `Last updated ${status.row?.updated_at ? new Date(status.row.updated_at).toLocaleString() : "—"}`
                : "Nothing saved for this environment yet."}
            </p>
          </div>
        </form>
      </div>

      <p className="text-xs text-stone-500">
        Keys live in <code className="rounded bg-stone-100 px-1">organization_provider_configs</code>{" "}
        and are read server-side only. A saved key never leaves the server — this page shows the mask,
        and a blank field keeps whatever is stored.
      </p>
    </div>
  );
}
