"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { Product, formatPrice } from "@/lib/data";

type PurchaseOptionsProps = {
  product: Product;
};

export function PurchaseOptions({ product }: PurchaseOptionsProps) {
  const [subscription, setSubscription] = useState(true);
  const { addItem, items } = useCart();
  const id = `${product.slug}:${subscription ? "sub" : "one"}`;
  const inCart = items.find((i) => i.id === id)?.quantity ?? 0;
  const price = subscription ? product.subscriptionPrice : product.retailPrice;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-stone-200 bg-white p-4">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">
          Choose your purchase
        </p>

        <label className={`mb-2 flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${subscription ? "border-[#4A6741] bg-[#F3E9DC]" : "border-stone-200"}`}>
          <input
            type="radio"
            name={`purchase-${product.slug}`}
            checked={subscription}
            onChange={() => setSubscription(true)}
            className="mt-1 accent-[#4A6741]"
          />
          <span className="flex-1">
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold text-stone-900">Subscribe &amp; Save 15%</span>
              <span className="text-sm font-semibold text-stone-900">{formatPrice(product.subscriptionPrice)}</span>
            </span>
            <span className="mt-1 block text-xs text-stone-600">
              Delivered every {product.servingsPerContainer} days — right when you run out. Pause, skip, or cancel anytime.
            </span>
          </span>
        </label>

        <label className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${!subscription ? "border-[#4A6741] bg-[#F3E9DC]" : "border-stone-200"}`}>
          <input
            type="radio"
            name={`purchase-${product.slug}`}
            checked={!subscription}
            onChange={() => setSubscription(false)}
            className="mt-1 accent-[#4A6741]"
          />
          <span className="flex-1">
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold text-stone-900">One-time purchase</span>
              <span className="text-sm font-semibold text-stone-900">{formatPrice(product.retailPrice)}</span>
            </span>
            <span className="mt-1 block text-xs text-stone-600">
              One bottle. 30 servings. No commitment.
            </span>
          </span>
        </label>
      </div>

      <button
        onClick={() => addItem(product, { subscription })}
        className="w-full rounded-lg px-6 py-3 font-medium text-white transition hover:opacity-90 active:scale-[0.99]"
        style={{ backgroundColor: "#4A6741" }}
      >
        {inCart > 0
          ? `Added (${inCart}) — ${subscription ? "Subscription" : "One-time"}`
          : `Add to Cart — ${formatPrice(price)}`}
      </button>

      <div className="grid grid-cols-3 gap-2 text-center text-[11px] leading-tight text-stone-600">
        <div className="rounded-lg border border-stone-200 p-2">
          <p className="font-medium text-stone-900">Made in USA</p>
          <p>GMP-certified</p>
        </div>
        <div className="rounded-lg border border-stone-200 p-2">
          <p className="font-medium text-stone-900">Whole herbs</p>
          <p>No fillers</p>
        </div>
        <div className="rounded-lg border border-stone-200 p-2">
          <p className="font-medium text-stone-900">30-day supply</p>
          <p>2 capsules daily</p>
        </div>
      </div>
    </div>
  );
}
