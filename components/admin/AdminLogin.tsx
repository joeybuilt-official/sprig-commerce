"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not sign in.");
        setBusy(false);
        return;
      }
      setPassword("");
      router.refresh();
    } catch {
      setError("Network error — try again.");
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="max-w-md rounded-lg border border-stone-200 bg-white p-6"
    >
      <label htmlFor="admin-password" className="block text-sm font-medium text-stone-600">
        Admin password
      </label>
      <input
        id="admin-password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2 text-base text-stone-900 outline-none focus:border-[#4A6741]"
        placeholder="Paste the admin password"
        required
      />
      {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={busy || password.length === 0}
        className="mt-4 w-full rounded-lg bg-[#4A6741] px-4 py-2.5 font-medium text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {busy ? "Checking…" : "Unlock"}
      </button>
      <p className="mt-3 text-xs text-stone-500">
        The session lasts 12 hours and stays on this browser only.
      </p>
    </form>
  );
}
