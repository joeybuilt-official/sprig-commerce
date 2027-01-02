import Link from "next/link";
import { brand } from "@/lib/data";

export const metadata = {
  title: "FAQ | Nava Bloom",
  description: "Answers about Nava Bloom formulas, orders, shipping, subscriptions, and returns.",
};

const sections = [
  {
    title: "Products",
    items: [
      ["Are Nava Bloom products safe?", "Our formulas are made with traditional whole herbs in a GMP-certified facility. If you are pregnant, nursing, taking medication, or have a medical condition, consult your healthcare provider before use."],
      ["Are they vegan?", "Yes — our capsules are plant-based and contain no animal-derived ingredients."],
      ["Do they contain fillers?", "No unnecessary fillers. The formulas are whole-herb capsules."],
      ["How should I store them?", "Keep in a cool, dry place away from direct sunlight."],
    ],
  },
  {
    title: "Orders & shipping",
    items: [
      ["When will my order ship?", "Orders usually ship within 1–2 business days."],
      ["How much is shipping?", "Free shipping on orders over $50. Otherwise calculated at checkout."],
      ["Do you ship internationally?", "Currently US only. International shipping is planned for later."],
      ["Can I track my order?", "Yes — you will receive a tracking link by email when your order ships."],
    ],
  },
  {
    title: "Subscriptions",
    items: [
      ["How does subscribe & save work?", "Choose the subscription option on any product. Save 15%, delivered every 30 days — timed to when you run out. Pause, skip, or cancel anytime."],
      ["Can I change my delivery date?", "Yes — from your account page or by emailing us."],
      ["Can I cancel anytime?", "Yes. No fees, no friction."],
    ],
  },
  {
    title: "Returns",
    items: [
      ["What is your return policy?", "If you are not satisfied, contact us within 30 days of delivery. We will make it right."],
    ],
  },
];

export default function FAQPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sections.flatMap((section) =>
      section.items.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      }))
    ),
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">Support</p>
      <h1 className="mb-8 font-heading text-4xl font-medium text-stone-900">Frequently asked questions</h1>

      <div className="space-y-10">
        {sections.map((section) => (
          <div key={section.title}>
            <h2 className="mb-4 font-heading text-xl font-medium text-stone-900">{section.title}</h2>
            <div className="space-y-5">
              {section.items.map(([q, a]) => (
                <div key={q}>
                  <h3 className="mb-1 font-medium text-stone-900">{q}</h3>
                  <p className="text-sm leading-relaxed text-stone-600">{a}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="mb-2 font-heading text-lg font-medium text-stone-900">Still have a question?</h2>
        <p className="mb-4 text-sm text-stone-600">We read every email and usually reply within 1–2 business days.</p>
        <Link href="/contact" className="text-sm font-medium underline" style={{ color: "#4A6741" }}>
          Contact us
        </Link>
      </div>

      <p className="mt-10 text-xs leading-relaxed text-stone-500">{brand.dsheaDisclaimer}</p>
    </div>
  );
}
