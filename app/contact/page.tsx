import { brand } from "@/lib/data";

export const metadata = {
  title: "Contact | Nava Bloom",
  description: "Contact Nava Bloom for questions about formulas, orders, or subscriptions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">Contact</p>
      <h1 className="mb-6 font-heading text-4xl font-medium text-stone-900">Contact us</h1>
      <p className="mb-8 max-w-2xl text-base leading-relaxed text-stone-700">
        Questions about a formula, an order, or your subscription? We read every email and usually reply within
        1–2 business days.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-stone-500">Email</p>
          <a href={`mailto:${brand.supportEmail}`} className="text-lg font-medium underline" style={{ color: "#4A6741" }}>
            {brand.supportEmail}
          </a>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-stone-500">Mailing address</p>
          <p className="text-sm leading-relaxed text-stone-700">
            Everyday Herbal, LLC<br />
            [Address to be added before launch]
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-stone-200 p-6" style={{ backgroundColor: "#F3E9DC" }}>
        <h2 className="mb-2 font-heading text-lg font-medium text-stone-900">Order or subscription help</h2>
        <p className="text-sm leading-relaxed text-stone-700">
          Include your order number if you have one. For subscription changes, tell us the email address on the
          account and what you would like to change.
        </p>
      </div>

      <p className="mt-10 text-xs leading-relaxed text-stone-500">{brand.dsheaDisclaimer}</p>
    </div>
  );
}
