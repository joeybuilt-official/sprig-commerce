import { createClient } from "@supabase/supabase-js";

export type Product = {
  slug: string;
  customerName: string;
  supplierName: string;
  supplierSlug: string;
  sku: string;
  retailPrice: number;
  subscriptionPrice: number;
  servingSize: string;
  servingsPerContainer: number;
  category: string;
  description: string;
  shortDescription: string;
  pregnancyWarning: string;
  ingredients?: string[];
  images?: string[];
};

// Brand config is still hardcoded for Nava Bloom until the shops table drives the storefront theme.
export const brand = {
  name: "Nava Bloom",
  slug: "nava-bloom",
  tagline: "Everyday Herbal for women's hormonal health.",
  dsheaDisclaimer:
    "These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.",
  pregnancyWarning:
    "If you are pregnant, nursing, taking medication, or have a medical condition, consult your healthcare provider before use.",
  supportEmail: "hello@navabloom.com",
  primaryColor: "#4A6741",
  secondaryColor: "#F3E9DC",
};

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createClient(url, anonKey);
}

// Fallback catalog used when Supabase is not configured or unreachable.
// This keeps the storefront rendering during local development before the database is up.
const fallbackProducts: Product[] = [
  {
    slug: "harmony",
    customerName: "Harmony",
    supplierName: "Menopause & Perimenopause",
    supplierSlug: "menopause-perimenopause",
    sku: "714938000222",
    retailPrice: 2800,
    subscriptionPrice: 2380,
    servingSize: "2 capsules",
    servingsPerContainer: 30,
    category: "Hormonal Balance",
    shortDescription: "A grounding blend for the menopause and perimenopause transition.",
    description:
      "Harmony is formulated to support the body through the hormonal shifts of menopause and perimenopause. Made with time-honored botanicals traditionally used to ease common transitional symptoms.",
    pregnancyWarning: brand.pregnancyWarning,
    ingredients: ["Black Cohosh", "Dong Quai", "Chaste Tree Berry", "Red Clover"],
  },
  {
    slug: "daily-balance",
    customerName: "Daily Balance",
    supplierName: "Hormone Support",
    supplierSlug: "hormone-support",
    sku: "296-HRMSPT",
    retailPrice: 2800,
    subscriptionPrice: 2380,
    servingSize: "2 capsules",
    servingsPerContainer: 30,
    category: "Hormonal Balance",
    shortDescription: "Daily botanical support for hormone harmony.",
    description:
      "Daily Balance combines adaptogenic and hormone-supportive herbs intended as a gentle daily ritual for women seeking equilibrium through their cycle.",
    pregnancyWarning: brand.pregnancyWarning,
    ingredients: ["Maca Root", "Ashwagandha", "Vitex", "B Vitamins"],
  },
  {
    slug: "feminine-vitality",
    customerName: "Feminine Vitality",
    supplierName: "Female Support",
    supplierSlug: "female-support",
    sku: "2632-FMLSUP",
    retailPrice: 2700,
    subscriptionPrice: 2295,
    servingSize: "2 capsules",
    servingsPerContainer: 30,
    category: "Women's Wellness",
    shortDescription: "Nourishing herbs for feminine energy and vitality.",
    description:
      "Feminine Vitality blends traditional women's wellness herbs to support energy, mood, and overall feminine balance.",
    pregnancyWarning: brand.pregnancyWarning,
    ingredients: ["Shatavari", "Dong Quai", "Licorice Root", "Burdock Root"],
  },
  {
    slug: "radiant-woman",
    customerName: "Radiant Woman",
    supplierName: "Daily Diva For Women",
    supplierSlug: "daily-diva-for-women",
    sku: "2719-DDFW",
    retailPrice: 2700,
    subscriptionPrice: 2295,
    servingSize: "2 capsules",
    servingsPerContainer: 30,
    category: "Daily Wellness",
    shortDescription: "Daily herbal nourishment for energy and healthy appearance.",
    description:
      "Radiant Woman is a daily multi-herbal formula crafted to support energy, healthy skin, hair, and overall well-being from the inside out.",
    pregnancyWarning: brand.pregnancyWarning,
    ingredients: ["Nettle Leaf", "Alfalfa", "Burdock Root", "Red Clover"],
  },
  {
    slug: "calm-and-clear",
    customerName: "Calm & Clear",
    supplierName: "NaturALL Calm",
    supplierSlug: "naturall-calm",
    sku: "2728-NAC",
    retailPrice: 2800,
    subscriptionPrice: 2380,
    servingSize: "2 capsules",
    servingsPerContainer: 30,
    category: "Stress & Mood",
    shortDescription: "Herbal calm for busy days and restless nights.",
    description:
      "Calm & Clear combines soothing botanicals traditionally used to promote a balanced mood and restful ease, without next-day grogginess.",
    pregnancyWarning: brand.pregnancyWarning,
    ingredients: ["Passionflower", "Lemon Balm", "Chamomile", "Skullcap"],
  },
];

function mapRow(row: any): Product {
  const supplier = row.supplier_products?.[0];
  const variant = row.product_variants?.find((v: any) => v.is_default) ?? row.product_variants?.[0];
  return {
    slug: row.slug,
    customerName: row.customer_name,
    supplierName: supplier?.supplier_name ?? row.customer_name,
    supplierSlug: supplier?.supplier_sku ?? row.slug,
    sku: variant?.sku ?? row.slug,
    retailPrice: variant?.price_cents ?? 0,
    subscriptionPrice: variant?.subscription_price_cents ?? variant?.price_cents ?? 0,
    servingSize: row.serving_size ?? "2 capsules",
    servingsPerContainer: row.servings_per_container ?? 30,
    category: row.category ?? "Wellness",
    description: row.customer_description ?? "",
    shortDescription: row.customer_description ? row.customer_description.split(".")[0] + "." : "",
    pregnancyWarning: row.pregnancy_warning ?? brand.pregnancyWarning,
    ingredients: row.metadata?.ingredients ?? [],
    images: row.images ?? [],
  };
}

export async function getProducts(): Promise<Product[]> {
  const supabase = getSupabase();
  if (!supabase) {
    return fallbackProducts;
  }
  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      product_variants(*),
      supplier_products(*, suppliers(name))
    `)
    .eq("status", "active")
    .eq("shop_id", "22222222-2222-2222-2222-222222222222");
  if (error || !data || data.length === 0) {
    console.warn("Supabase products fetch failed or empty, using fallback catalog:", error?.message);
    return fallbackProducts;
  }
  return data.map(mapRow);
}

export async function getProduct(slug: string): Promise<Product | null> {
  const supabase = getSupabase();
  if (!supabase) {
    return fallbackProducts.find((p) => p.slug === slug) ?? null;
  }
  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      product_variants(*),
      supplier_products(*, suppliers(name))
    `)
    .eq("slug", slug)
    .eq("shop_id", "22222222-2222-2222-2222-222222222222")
    .single();
  if (error || !data) {
    console.warn("Supabase product fetch failed, using fallback:", error?.message);
    return fallbackProducts.find((p) => p.slug === slug) ?? null;
  }
  return mapRow(data);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function perServingPrice(cents: number, servings: number): string {
  if (!servings) return formatPrice(cents);
  return `$${(cents / servings / 100).toFixed(2)}`;
}
