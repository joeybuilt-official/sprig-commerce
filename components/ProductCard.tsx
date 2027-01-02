import Link from "next/link";
import { Product, formatPrice } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  const isStartHere = product.slug === "harmony";

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:shadow-lg"
    >
      {isStartHere && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#4A6741] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
          Start here
        </span>
      )}
      <div className="aspect-square bg-stone-100 relative overflow-hidden">
        <picture>
          <source
            srcSet={`/images/${product.slug === "calm-and-clear" ? "calm-clear" : product.slug}.webp`}
            type="image/webp"
          />
          <img
            src={`/images/${product.slug === "calm-and-clear" ? "calm-clear" : product.slug}.png`}
            alt={product.customerName}
            width={800}
            height={800}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </picture>
      </div>
      <div className="p-5">
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-stone-500">
          {product.category}
        </p>
        <h3 className="mb-2 font-heading text-lg font-semibold text-stone-900">
          {product.customerName}
        </h3>
        <p className="mb-4 line-clamp-2 text-sm text-stone-600">
          {product.shortDescription}
        </p>
        <div className="flex items-baseline justify-between">
          <span className="font-semibold text-stone-900">{formatPrice(product.retailPrice)}</span>
          <span className="text-xs text-stone-500">30-day supply</span>
        </div>
        <p className="mt-1 text-xs text-[#4A6741]">
          or {formatPrice(product.subscriptionPrice)} with subscription
        </p>
      </div>
    </Link>
  );
}
