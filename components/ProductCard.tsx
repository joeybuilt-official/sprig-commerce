import Link from "next/link";
import { Product, formatPrice, perServingPrice } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:shadow-lg"
    >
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
          <span className="text-xs text-stone-500">
            {perServingPrice(product.retailPrice, product.servingsPerContainer)} / serving
          </span>
        </div>
      </div>
    </Link>
  );
}
