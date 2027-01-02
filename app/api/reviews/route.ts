import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function clean(value: unknown, max: number): string {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(request: NextRequest) {
  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json({ error: "Reviews are not configured." }, { status: 503 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this field.
  if (payload.website) {
    return NextResponse.json({ ok: true });
  }

  const productSlug = clean(payload.productSlug, 120);
  const customerName = clean(payload.customerName, 80);
  const email = clean(payload.email, 200);
  const title = clean(payload.title, 120);
  const body = clean(payload.body, 2000);
  const rating = Number(payload.rating);

  if (!productSlug || !customerName || !body || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Please add a name, rating, and review." }, { status: 400 });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error } = await supabase.from("product_reviews").insert({
    product_slug: productSlug,
    customer_name: customerName,
    email: email || null,
    rating,
    title: title || null,
    body,
    status: "pending",
  });

  if (error) {
    return NextResponse.json({ error: "Could not save your review." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
