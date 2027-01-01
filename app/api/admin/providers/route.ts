import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin-auth";
import { listProviderConfigsMasked, saveProviderConfig } from "@/lib/providers";
import type { ProviderEnv, ProviderName } from "@/lib/providers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PROVIDERS: ProviderName[] = ["stripe", "resend", "easypost", "smtp"];
const ENVIRONMENTS: ProviderEnv[] = ["test", "live"];

async function authorized(): Promise<boolean> {
  const jar = await cookies();
  return verifySessionToken(jar.get(ADMIN_COOKIE)?.value);
}

export async function GET() {
  if (!(await authorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const configs = await listProviderConfigsMasked();
    return NextResponse.json({ configs });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not read provider configs." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!(await authorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    provider?: unknown;
    environment?: unknown;
    label?: unknown;
    is_active?: unknown;
    config?: unknown;
  };

  const provider = body.provider as ProviderName;
  const environment = body.environment as ProviderEnv;

  if (!PROVIDERS.includes(provider)) {
    return NextResponse.json({ error: "Unknown provider." }, { status: 400 });
  }
  if (!ENVIRONMENTS.includes(environment)) {
    return NextResponse.json({ error: "Unknown environment." }, { status: 400 });
  }
  const config =
    body.config && typeof body.config === "object"
      ? (body.config as Record<string, unknown>)
      : {};

  const result = await saveProviderConfig({
    provider,
    environment,
    label: typeof body.label === "string" ? body.label : "default",
    config,
    is_active: typeof body.is_active === "boolean" ? body.is_active : true,
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.errors.join(" "), errors: result.errors }, { status: 400 });
  }
  return NextResponse.json({ ok: true, config: result.row });
}
