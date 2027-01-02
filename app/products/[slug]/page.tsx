import { notFound } from "next/navigation";
import { getProduct, getProducts, formatPrice, perServingPrice, brand } from "@/lib/data";
import { AddToCartButton } from "@/components/AddToCartButton";
import Link from "next/link";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return notFound();

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.customerName,
    description: product.description,
    sku: product.sku,
    brand: { "@type": "Brand", name: brand.name },
    image: `https://navabloom.com/images/${product.slug === "calm-and-clear" ? "calm-clear" : product.slug}.png`,
    offers: {
      "@type": "Offer",
      price: (product.retailPrice / 100).toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `https://navabloom.com/products/${product.slug}`,
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Link href="/" className="mb-6 inline-block text-sm text-stone-600 hover:text-stone-900">
        ← Back to shop
      </Link>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-2xl bg-stone-100">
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
              className="h-full w-full object-cover"
            />
          </picture>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-stone-500">
            {product.category}
          </p>
          <h1 className="mb-4 font-heading text-4xl font-medium text-stone-900">
            {product.customerName}
          </h1>
          <p className="mb-6 text-stone-700">{product.description}</p>

          <div className="mb-6">
            <span className="text-3xl font-semibold text-stone-900">{formatPrice(product.retailPrice)}</span>
            <span className="ml-2 text-sm text-stone-500">
              {perServingPrice(product.retailPrice, product.servingsPerContainer)} / serving
            </span>
          </div>

          <div className="mb-6 rounded-lg p-4" style={{ backgroundColor: "#F3E9DC" }}>
            <p className="text-sm font-medium text-stone-900">Subscribe &amp; Save 15%</p>
            <p className="text-sm text-stone-700">
              {formatPrice(product.subscriptionPrice)} every 90 days. Pause, skip, or cancel anytime.
            </p>
          </div>

          <AddToCartButton product={product} />

          <div className="mb-8 mt-8">
            <h2 className="mb-2 font-heading text-lg font-medium text-stone-900">How to use</h2>
            <p className="text-sm leading-relaxed text-stone-700">
              Take two capsules daily with water, ideally with a meal. Give it 30 days of consistent use.
              Do not exceed the recommended serving.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="mb-2 font-heading text-lg font-medium text-stone-900">Details</h2>
            <ul className="space-y-1 text-sm text-stone-700">
              <li><strong>Serving size:</strong> {product.servingSize}</li>
              <li><strong>Servings per container:</strong> {product.servingsPerContainer}</li>
              <li><strong>SKU:</strong> {product.sku}</li>
            </ul>
          </div>

          {product.ingredients && product.ingredients.length > 0 && (
            <div className="mb-8">
              <h2 className="mb-2 font-heading text-lg font-medium text-stone-900">Key Ingredients</h2>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span key={ing} className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs text-stone-700">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mb-6 rounded-lg border border-stone-200 p-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-stone-500">Important</p>
            <p className="mb-2 text-xs text-stone-600">{product.pregnancyWarning}</p>
            <p className="text-xs text-stone-500">{brand.dsheaDisclaimer}</p>
          </div>

          <p className="text-xs text-stone-500">
            Questions about this formula? Read the{" "}
            <Link href="/faq" className="underline">FAQ</Link> or{" "}
            <Link href="/contact" className="underline">contact us</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
