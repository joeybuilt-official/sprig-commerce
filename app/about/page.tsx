import Link from "next/link";
import { brand } from "@/lib/data";

export const metadata = {
  title: "About Nava Bloom | Everyday Herbal for Women's Hormonal Health",
  description: "Why Nava Bloom exists, how our formulas are made, and the principles behind our women's hormonal wellness line.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">About</p>
      <h1 className="mb-6 font-heading text-4xl font-medium text-stone-900">About Nava Bloom</h1>
      <div className="space-y-5 text-base leading-relaxed text-stone-700">
        <p>
          Nava Bloom is a women's hormonal wellness brand built on a simple belief: women deserve honest support
          through every season of their hormonal lives — without hype, without confusing labels, and without being
          talked down to.
        </p>
        <p>
          We work with a trusted herbal supplier in Utah that has been making traditional whole-herb formulas since
          1979. Every Nava Bloom formula is made in the USA in a GMP-certified facility, with no unnecessary fillers.
        </p>
        <p>
          We are not here to promise miracles. We are here to offer steady, traditional botanical support — and to
          tell you exactly what is in the bottle.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="mb-4 font-heading text-xl font-medium text-stone-900">Our principles</h2>
        <ul className="space-y-3 text-sm text-stone-700">
          <li>Traditional herbs, clearly labeled.</li>
          <li>Structure/function claims only. No cure claims.</li>
          <li>Women-first formulas for real hormonal seasons.</li>
          <li>Transparent pricing and per-serving costs.</li>
        </ul>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/#products"
          className="rounded-lg px-6 py-3 text-sm font-medium text-white"
          style={{ backgroundColor: "#4A6741" }}
        >
          Shop the formulas
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-stone-300 px-6 py-3 text-sm font-medium text-stone-800"
        >
          Contact us
        </Link>
      </div>

      <p className="mt-10 text-xs leading-relaxed text-stone-500">{brand.dsheaDisclaimer}</p>
    </div>
  );
}
