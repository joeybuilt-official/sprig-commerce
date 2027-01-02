import { notFound } from "next/navigation";
import { getProduct, getProducts, formatPrice, brand } from "@/lib/data";
import { getProductDetail } from "@/lib/product-details";
import { PurchaseOptions } from "@/components/PurchaseOptions";
import { StickyAddToCart } from "@/components/StickyAddToCart";
import { ReviewsSection } from "@/components/ReviewsSection";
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

  const detail = getProductDetail(product.slug);
  const crossSell = detail ? await getProduct(detail.crossSellSlug) : null;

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
    <div className="mx-auto max-w-6xl px-6 py-12 pb-28 md:pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Link href="/" className="mb-6 inline-block text-sm text-stone-600 hover:text-stone-900">
        ← Back to shop
      </Link>

      <div className="grid gap-12 lg:grid-cols-2">
        <div>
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
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs text-stone-600">
            <div className="rounded-lg border border-stone-200 p-3">
              <p className="font-medium text-stone-900">Made in USA</p>
              <p>GMP-certified facility</p>
            </div>
            <div className="rounded-lg border border-stone-200 p-3">
              <p className="font-medium text-stone-900">Whole herbs</p>
              <p>No unnecessary fillers</p>
            </div>
            <div className="rounded-lg border border-stone-200 p-3">
              <p className="font-medium text-stone-900">30 servings</p>
              <p>2 capsules daily</p>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-stone-500">
            {product.category}
          </p>
          <h1 className="mb-4 font-heading text-4xl font-medium text-stone-900">
            {product.customerName}
          </h1>
          <p className="mb-6 text-stone-700">{product.description}</p>

          <div className="mb-2 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-stone-900">{formatPrice(product.retailPrice)}</span>
            <span className="text-sm text-stone-500">per bottle · 30 servings</span>
          </div>
          <p className="mb-6 text-sm text-stone-600">
            Take two capsules daily. Most women give it 30 days of consistent use before judging fit.
          </p>

          <div className="mb-6 rounded-lg p-4" style={{ backgroundColor: "#F3E9DC" }}>
            <p className="text-sm font-medium text-stone-900">Subscribe &amp; Save 15%</p>
            <p className="text-sm text-stone-700">
              {formatPrice(product.subscriptionPrice)} every {product.servingsPerContainer} days — delivered when you run out. Pause, skip, or cancel anytime.
            </p>
          </div>

          <PurchaseOptions product={product} />

          {detail && (
            <>
              <div className="mb-8 mt-10">
                <h2 className="mb-3 font-heading text-xl font-medium text-stone-900">Who it's for</h2>
                <ul className="space-y-2 text-sm leading-relaxed text-stone-700">
                  {detail.whoFor.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" style={{ color: "#4A6741" }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8 rounded-xl border border-stone-200 bg-white p-5">
                <h2 className="mb-3 font-heading text-xl font-medium text-stone-900">What it's for</h2>
                <ul className="space-y-2 text-sm leading-relaxed text-stone-700">
                  {detail.supports.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" style={{ color: "#4A6741" }}>✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-stone-500">
                  *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="mb-3 font-heading text-xl font-medium text-stone-900">Key ingredients</h2>
                <div className="space-y-3">
                  {detail.ingredientNotes.map((ing) => (
                    <div key={ing.name} className="rounded-lg border border-stone-200 p-4">
                      <p className="text-sm font-medium text-stone-900">{ing.name}</p>
                      <p className="text-sm text-stone-600">{ing.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="mb-3 font-heading text-xl font-medium text-stone-900">What to expect</h2>
                <div className="space-y-3">
                  {detail.timeline.map((step) => (
                    <div key={step.label} className="flex gap-4">
                      <p className="min-w-[5.5rem] text-sm font-medium text-stone-900">{step.label}</p>
                      <p className="text-sm leading-relaxed text-stone-600">{step.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="mb-3 font-heading text-xl font-medium text-stone-900">Questions about {product.customerName}</h2>
                <div className="space-y-4">
                  {detail.productFaq.map((faq) => (
                    <div key={faq.q}>
                      <p className="mb-1 text-sm font-medium text-stone-900">{faq.q}</p>
                      <p className="text-sm leading-relaxed text-stone-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="mb-8">
            <h2 className="mb-2 font-heading text-lg font-medium text-stone-900">Details</h2>
            <ul className="space-y-1 text-sm text-stone-700">
              <li><strong>Serving size:</strong> {product.servingSize}</li>
              <li><strong>Servings per container:</strong> {product.servingsPerContainer}</li>
              <li><strong>SKU:</strong> {product.sku}</li>
            </ul>
          </div>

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

      {crossSell && detail && (
        <section className="mt-16 border-t border-stone-200 pt-10">
          <h2 className="mb-4 font-heading text-2xl font-medium text-stone-900">Complete the routine</h2>
          <p className="mb-6 max-w-2xl text-sm text-stone-600">{detail.crossSellReason}</p>
          <Link
            href={`/products/${crossSell.slug}`}
            className="group flex max-w-xl items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 transition hover:shadow-lg"
          >
            <img
              src={`/images/${crossSell.slug === "calm-and-clear" ? "calm-clear" : crossSell.slug}.png`}
              alt={crossSell.customerName}
              width={120}
              height={120}
              className="h-24 w-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{crossSell.category}</p>
              <p className="font-heading text-lg font-medium text-stone-900">{crossSell.customerName}</p>
              <p className="text-sm text-stone-600">{crossSell.shortDescription}</p>
              <p className="mt-1 text-sm font-medium text-stone-900">{formatPrice(crossSell.retailPrice)}</p>
            </div>
            <span className="text-sm font-medium" style={{ color: "#4A6741" }}>View →</span>
          </Link>
        </section>
      )}

      <ReviewsSection productSlug={product.slug} productName={product.customerName} />

      <StickyAddToCart product={product} subscription={false} />
    </div>
  );
}
