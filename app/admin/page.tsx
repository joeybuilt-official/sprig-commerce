import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminConfigured, verifySessionToken } from "@/lib/admin-auth";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { ProviderConfigManager } from "@/components/admin/ProviderConfigManager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Provider keys | Nava Bloom",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const jar = await cookies();
  const authed = verifySessionToken(jar.get(ADMIN_COOKIE)?.value);
  const configured = adminConfigured();

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <header className="mb-10">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-stone-500">
            Nava Bloom · Admin
          </p>
          <h1 className="font-heading text-3xl font-medium text-stone-900">Provider keys</h1>
          <p className="mt-3 max-w-xl text-stone-600">
            Stripe and Resend credentials for this store. Keys are stored server-side and never sent
            back to this browser — once saved you will only ever see the last four characters.
          </p>
        </header>

        {!configured ? (
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
            <p className="font-medium">Admin access is not set up on this server yet.</p>
            <p className="mt-2">
              The container needs an <code className="rounded bg-amber-100 px-1">ADMIN_PASSWORD</code>{" "}
              environment value before this page can accept a login.
            </p>
          </div>
        ) : authed ? (
          <ProviderConfigManager />
        ) : (
          <AdminLogin />
        )}
      </div>
    </div>
  );
}
