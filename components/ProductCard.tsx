import Link from "next/link";
import Image from "next/image";
import { Product, formatPrice, perServingPrice } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:shadow-lg"
    >
      <div className="aspect-square bg-stone-100 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-heading text-4xl text-stone-300">{product.customerName[0]}</span>
        </div>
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
