import Link from "next/link";
import { brand } from "@/lib/data";

export const metadata = {
  title: "Shipping & Returns | Nava Bloom",
  description: "Nava Bloom shipping times, rates, and return policy.",
};

export default function ShippingReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">Support</p>
      <h1 className="mb-8 font-heading text-4xl font-medium text-stone-900">Shipping &amp; returns</h1>

      <div className="space-y-8 text-sm leading-relaxed text-stone-700">
        <div>
          <h2 className="mb-2 font-heading text-xl font-medium text-stone-900">Shipping</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Orders usually ship within 1–2 business days.</li>
            <li>Free shipping on US orders over $50.</li>
            <li>Shipping cost for orders under $50 is calculated at checkout.</li>
            <li>You will receive a tracking link by email when your order ships.</li>
            <li>We currently ship within the United States only.</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-heading text-xl font-medium text-stone-900">Returns</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>If you are not satisfied, contact us within 30 days of delivery.</li>
            <li>We will make it right — replacement, exchange, or refund where appropriate.</li>
            <li>For safety and legal reasons, opened supplements may not be eligible for return in every case.</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-heading text-xl font-medium text-stone-900">Subscription changes</h2>
          <p>
            You can pause, skip, or cancel your subscription anytime from your account or by emailing{" "}
            <a href={`mailto:${brand.supportEmail}`} className="underline" style={{ color: "#4A6741" }}>
              {brand.supportEmail}
            </a>.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <Link href="/contact" className="text-sm font-medium underline" style={{ color: "#4A6741" }}>
          Contact support
        </Link>
      </div>

      <p className="mt-10 text-xs leading-relaxed text-stone-500">{brand.dsheaDisclaimer}</p>
    </div>
  );
}
