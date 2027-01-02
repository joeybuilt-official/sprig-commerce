import Link from "next/link";
import { brand } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white pt-12 pb-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="mb-3 font-heading text-lg font-semibold text-stone-900">Nava Bloom</p>
            <p className="text-sm text-stone-600">
              Natural support for hormonal balance through every season.
            </p>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">Shop</p>
            <ul className="space-y-2 text-sm text-stone-600">
              <li><Link href="/#products" className="hover:text-stone-900">All formulas</Link></li>
              <li><Link href="/about" className="hover:text-stone-900">About</Link></li>
              <li><Link href="/faq" className="hover:text-stone-900">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">Support</p>
            <ul className="space-y-2 text-sm text-stone-600">
              <li><Link href="/contact" className="hover:text-stone-900">Contact</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-stone-900">Shipping &amp; returns</Link></li>
              <li><a href={`mailto:${brand.supportEmail}`} className="hover:text-stone-900">{brand.supportEmail}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-100 pt-6">
          <p className="mb-3 text-xs leading-relaxed text-stone-500">{brand.dsheaDisclaimer}</p>
          <p className="mb-6 text-xs leading-relaxed text-stone-500">{brand.pregnancyWarning}</p>
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} Nava Bloom / Everyday Herbal, LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
