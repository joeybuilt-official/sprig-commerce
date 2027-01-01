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
};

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

export const products: Product[] = [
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
    ingredients: ["Damiana", "Shatavari", "Wild Yam", "Ginger"],
  },
  {
    slug: "radiant-woman",
    customerName: "Radiant Woman",
    supplierName: "Daily Diva For Women",
    supplierSlug: "daily-diva-for-women",
    sku: "714938000529-01",
    retailPrice: 2900,
    subscriptionPrice: 2465,
    servingSize: "2 capsules",
    servingsPerContainer: 30,
    category: "Daily Wellness",
    shortDescription: "Whole-body daily support for the modern woman.",
    description:
      "Radiant Woman delivers a thoughtful combination of botanicals and micronutrients chosen to support daily vitality, skin health, and inner balance.",
    pregnancyWarning: brand.pregnancyWarning,
    ingredients: ["Horsetail", "Nettle Leaf", "Burdock Root", "Zinc"],
  },
  {
    slug: "calm-and-clear",
    customerName: "Calm & Clear",
    supplierName: "NaturALL Calm",
    supplierSlug: "naturall-calm",
    sku: "714938000406",
    retailPrice: 2500,
    subscriptionPrice: 2125,
    servingSize: "2 capsules",
    servingsPerContainer: 30,
    category: "Stress & Mood",
    shortDescription: "Botanical calm for busy days and restless nights.",
    description:
      "Calm & Clear is a gentle blend of calming herbs crafted to help ease daily stress and support a centered, clear-headed state.",
    pregnancyWarning: brand.pregnancyWarning,
    ingredients: ["Passionflower", "Lemon Balm", "California Poppy", "Magnesium"],
  },
];

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function perServingPrice(cents: number, servings: number): string {
  return `$${(cents / 100 / servings).toFixed(2)}`;
}
