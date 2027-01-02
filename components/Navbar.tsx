"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function Navbar() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/images/logo-icon.svg"
            alt="Nava Bloom"
            className="h-8 w-8"
          />
          <span className="font-heading text-xl font-semibold tracking-tight text-stone-900">
            Nava Bloom
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/#products" className="text-sm font-medium text-stone-700 hover:text-stone-900">
            Shop
          </Link>
          <Link href="/quiz" className="hidden text-sm font-medium text-stone-700 hover:text-stone-900 sm:inline">
            Quiz
          </Link>
          <Link href="/about" className="hidden text-sm font-medium text-stone-700 hover:text-stone-900 sm:inline">
            About
          </Link>
          <Link href="/faq" className="hidden text-sm font-medium text-stone-700 hover:text-stone-900 sm:inline">
            FAQ
          </Link>
          <Link href="/contact" className="hidden text-sm font-medium text-stone-700 hover:text-stone-900 sm:inline">
            Contact
          </Link>
          <Link href="/cart" className="relative text-sm font-medium text-stone-700 hover:text-stone-900">
            Cart
            {count > 0 && (
              <span className="absolute -right-3 -top-2 flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: "#4A6741" }}>
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
