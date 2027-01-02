"use client";

import { useCart } from "@/lib/cart";
import { Product, formatPrice } from "@/lib/data";

type StickyAddToCartProps = {
  product: Product;
  subscription?: boolean;
};

export function StickyAddToCart({ product, subscription = true }: StickyAddToCartProps) {
  const { addItem } = useCart();
  const price = subscription ? product.subscriptionPrice : product.retailPrice;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-stone-900">{product.customerName}</p>
          <p className="text-xs text-stone-600">
            {formatPrice(price)} · {subscription ? "Subscription" : "One-time"}
          </p>
        </div>
        <button
          onClick={() => addItem(product, { subscription })}
          className="rounded-lg px-5 py-3 text-sm font-medium text-white"
          style={{ backgroundColor: "#4A6741" }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
