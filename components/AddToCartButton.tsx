"use client";

import { useCart } from "@/lib/cart";
import { Product } from "@/lib/data";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem, items } = useCart();
  const inCart = items.find((i) => i.slug === product.slug)?.quantity ?? 0;

  return (
    <button
      onClick={() => addItem(product)}
      className="w-full rounded-lg px-6 py-3 font-medium text-white transition hover:opacity-90 active:scale-[0.99]"
      style={{ backgroundColor: "#4A6741" }}
    >
      {inCart > 0 ? `Added (${inCart})` : "Add to Cart"}
    </button>
  );
}
