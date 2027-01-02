"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

function formatPriceCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function CartPage() {
  const { items, updateQuantity, removeItem, total, count } = useCart();

  if (count === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h1 className="mb-4 font-heading text-3xl text-stone-900">Your cart is empty</h1>
        <p className="mb-8 text-stone-600">Find something that supports your everyday wellness.</p>
        <Link
          href="/"
          className="inline-block rounded-lg px-6 py-3 font-medium text-white"
          style={{ backgroundColor: "#4A6741" }}
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-8 font-heading text-3xl text-stone-900">Shopping Cart</h1>

      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-6"
          >
            <div className="flex-1">
              <Link
                href={`/products/${item.slug}`}
                className="font-heading text-lg font-medium text-stone-900 hover:underline"
              >
                {item.name}
              </Link>
              <p className="text-sm text-stone-500">
                SKU: {item.sku}{item.subscription ? " · Subscription" : ""}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-lg border border-stone-200">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="px-3 py-2 text-stone-600 hover:bg-stone-50"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="min-w-[2rem] text-center text-sm">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="px-3 py-2 text-stone-600 hover:bg-stone-50"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <div className="min-w-[6rem] text-right">
                <p className="font-medium text-stone-900">{formatPriceCents(item.price * item.quantity)}</p>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="text-sm text-stone-500 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-stone-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between text-lg font-medium text-stone-900">
          <span>Estimated total</span>
          <span>{formatPriceCents(total)}</span>
        </div>
        <p className="mb-6 text-sm text-stone-500">
          Shipping and taxes calculated at checkout. Real checkout is coming soon.
        </p>
        <button
          disabled
          className="w-full rounded-lg px-6 py-3 font-medium text-white opacity-60"
          style={{ backgroundColor: "#4A6741" }}
        >
          Checkout — Coming Soon
        </button>
      </div>
    </div>
  );
}
