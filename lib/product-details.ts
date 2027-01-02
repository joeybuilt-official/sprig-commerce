export type ProductDetail = {
  whoFor: string[];
  supports: string[];
  ingredientNotes: { name: string; note: string }[];
  timeline: { label: string; text: string }[];
  productFaq: { q: string; a: string }[];
  crossSellSlug: string;
  crossSellReason: string;
};

export const productDetails: Record<string, ProductDetail> = {
  harmony: {
    whoFor: [
      "Women in perimenopause or menopause noticing hot flashes, night sweats, or temperature swings.",
      "Women whose cycles have become irregular or unpredictable.",
      "Women who want traditional botanical support through the transition, without prescription hormones.",
    ],
    supports: [
      "A daily herbal ritual for perimenopause and menopause.",
      "For the days when your cycle, sleep, or mood feel less predictable.",
      "A traditional botanical approach — not a prescription.",
      "Two capsules a day. One bottle lasts 30 days.",
    ],
    ingredientNotes: [
      { name: "Black Cohosh", note: "A traditional herb long used to support menopausal comfort." },
      { name: "Dong Quai", note: "A traditional women's tonic used in herbal formulas for hormonal balance." },
      { name: "Chaste Tree Berry", note: "Traditionally used to support cycle regularity and hormonal equilibrium." },
      { name: "Red Clover", note: "A botanical source of isoflavones traditionally used for women's comfort in midlife." },
    ],
    timeline: [
      { label: "Weeks 1–2", text: "A gentle settling-in period. Some women notice subtle shifts in comfort and sleep." },
      { label: "Day 30", text: "The point where most women can judge whether the formula fits their body." },
      { label: "Days 60–90", text: "Consistent daily use is where traditional herbal support tends to show its full benefit." },
    ],
    productFaq: [
      { q: "Can I take Harmony with hormone replacement therapy?", a: "Talk to your healthcare provider first. Some botanicals can interact with prescription hormones, and your provider knows your history." },
      { q: "Will this stop hot flashes?", a: "We do not make that claim. Harmony is traditionally used to support hormonal comfort during menopause. Individual experiences vary." },
      { q: "How long should I take it?", a: "Many women use it daily through the transition. Give it at least 30 days of consistent use before judging fit." },
    ],
    crossSellSlug: "calm-and-clear",
    crossSellReason: "Pair Harmony with Calm & Clear for steadier moods and better sleep support during the transition.",
  },
  "daily-balance": {
    whoFor: [
      "Women who want a daily baseline of hormonal support rather than a symptom-specific formula.",
      "Women noticing PMS-related mood or energy shifts.",
      "Women building a simple daily herbal ritual.",
    ],
    supports: [
      "A simple daily baseline for cycle and mood.",
      "For women who want one formula they can take every day.",
      "A gentle routine, not a quick fix.",
      "Two capsules a day. One bottle lasts 30 days.",
    ],
    ingredientNotes: [
      { name: "Maca Root", note: "A traditional adaptogenic root used to support energy and hormonal balance." },
      { name: "Ashwagandha", note: "An adaptogen traditionally used to support the body's stress response." },
      { name: "Vitex", note: "Also known as chaste tree berry, traditionally used for cycle support." },
      { name: "B Vitamins", note: "Nutrients that support daily energy and nervous system function." },
    ],
    timeline: [
      { label: "Weeks 1–2", text: "A gentle introduction. Take it daily and let your body adjust." },
      { label: "Day 30", text: "A good checkpoint for mood, energy, and cycle comfort." },
      { label: "Days 60–90", text: "Daily consistency is the point of this formula. Keep it simple." },
    ],
    productFaq: [
      { q: "Is Daily Balance a replacement for Harmony?", a: "No. Daily Balance is a daily baseline; Harmony is focused on the menopause transition. Some women use one, some use both." },
      { q: "Can I take it every day?", a: "Yes. The formula is designed as a daily ritual. Take two capsules with water and food." },
      { q: "Does it contain caffeine?", a: "No." },
    ],
    crossSellSlug: "radiant-woman",
    crossSellReason: "Daily Balance pairs naturally with Radiant Woman for daily hormonal and whole-body support.",
  },
  "feminine-vitality": {
    whoFor: [
      "Women who feel low in energy, drive, or feminine vitality.",
      "Women looking for traditional botanical support for mood and vitality.",
      "Women building a broader women's wellness routine.",
    ],
    supports: [
      "For the days you want to feel more like yourself.",
      "A traditional women's tonic for energy and vitality.",
      "For women building a broader wellness routine.",
      "Two capsules a day. One bottle lasts 30 days.",
    ],
    ingredientNotes: [
      { name: "Shatavari", note: "An Ayurvedic women's tonic traditionally used to support vitality." },
      { name: "Dong Quai", note: "A traditional women's herb used in formulas for hormonal balance." },
      { name: "Licorice Root", note: "A traditional tonic herb; consult your provider if you have blood pressure concerns." },
      { name: "Burdock Root", note: "A traditional cleansing and wellness herb." },
    ],
    timeline: [
      { label: "Weeks 1–2", text: "A gentle start. Most women begin with one bottle and assess how they feel." },
      { label: "Day 30", text: "A good point to evaluate energy, mood, and vitality." },
      { label: "Days 60–90", text: "Traditional tonics are typically used consistently over time." },
    ],
    productFaq: [
      { q: "Is this a libido product?", a: "No. Feminine Vitality is a traditional women's wellness formula. We do not make libido or treatment claims." },
      { q: "Can I take it with other Nava Bloom formulas?", a: "Many women pair it with Daily Balance. Start one at a time and consult your provider if you take medication." },
      { q: "Does licorice root affect blood pressure?", a: "Licorice root can affect blood pressure in some people. Consult your healthcare provider before use if you have hypertension or take blood pressure medication." },
    ],
    crossSellSlug: "daily-balance",
    crossSellReason: "Pair Feminine Vitality with Daily Balance for a complete daily women's wellness routine.",
  },
  "radiant-woman": {
    whoFor: [
      "Women who want a daily herbal foundation for energy and healthy appearance.",
      "Women building a simple daily wellness routine.",
      "Women looking for plant-based daily support without a dozen bottles.",
    ],
    supports: [
      "A daily herbal foundation for energy and healthy appearance.",
      "For women who want one simple daily formula.",
      "Plant-based daily support, without a cabinet full of bottles.",
      "Two capsules a day. One bottle lasts 30 days.",
    ],
    ingredientNotes: [
      { name: "Nettle Leaf", note: "A traditional nutritive herb used to support daily wellness." },
      { name: "Alfalfa", note: "A nutrient-rich traditional herb; consult your provider if you have an autoimmune condition." },
      { name: "Burdock Root", note: "A traditional herb used in wellness and cleansing formulas." },
      { name: "Red Clover", note: "A traditional botanical used for women's wellness." },
    ],
    timeline: [
      { label: "Weeks 1–2", text: "A gentle daily introduction." },
      { label: "Day 30", text: "A good checkpoint for energy and overall well-being." },
      { label: "Days 60–90", text: "Daily consistency is the point of a foundational formula." },
    ],
    productFaq: [
      { q: "Is this a multivitamin?", a: "No. It is a traditional herbal daily formula, not a multivitamin." },
      { q: "Can I take it with Daily Balance?", a: "Yes, many women do. Start one at a time and consult your provider if you take medication." },
      { q: "Does alfalfa interact with anything?", a: "Alfalfa contains vitamin K and may interact with blood thinners or autoimmune conditions. Consult your healthcare provider." },
    ],
    crossSellSlug: "daily-balance",
    crossSellReason: "Radiant Woman pairs with Daily Balance for daily hormonal and whole-body support.",
  },
  "calm-and-clear": {
    whoFor: [
      "Women whose nervous system needs a softer landing at the end of the day.",
      "Women navigating busy, stressful hormonal seasons.",
      "Women who want traditional calm support without next-day grogginess.",
    ],
    supports: [
      "A softer landing at the end of a busy day.",
      "For the days when your nervous system needs a break.",
      "A traditional calming blend for mood and wind-down.",
      "Two capsules a day. One bottle lasts 30 days.",
    ],
    ingredientNotes: [
      { name: "Passionflower", note: "A traditional calming herb used to support relaxation." },
      { name: "Lemon Balm", note: "A soothing botanical traditionally used for calm and mood." },
      { name: "Chamomile", note: "A classic calming herb used in evening rituals." },
      { name: "Skullcap", note: "A traditional nervine used to support calm." },
    ],
    timeline: [
      { label: "Weeks 1–2", text: "A gentle settling-in period. Many women notice a softer evening rhythm." },
      { label: "Day 30", text: "A good checkpoint for mood and sleep routine." },
      { label: "Days 60–90", text: "Use consistently as part of your evening wind-down." },
    ],
    productFaq: [
      { q: "Will this make me drowsy?", a: "Some calming herbs can cause drowsiness. Do not drive or operate machinery after taking it if you feel drowsy." },
      { q: "Can I take it during the day?", a: "Yes, if you tolerate it well. Many women prefer it in the evening." },
      { q: "Can I take it with Harmony?", a: "Yes, many women pair them. Start one at a time and consult your provider if you take medication." },
    ],
    crossSellSlug: "harmony",
    crossSellReason: "Calm & Clear pairs with Harmony for steadier moods and better sleep support during the transition.",
  },
};

export function getProductDetail(slug: string): ProductDetail | undefined {
  return productDetails[slug];
}
