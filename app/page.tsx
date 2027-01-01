import { ProductCard } from "@/components/ProductCard";
import { brand, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden" style={{ backgroundColor: "#F3E9DC" }}>
        <div className="absolute inset-0 opacity-30">
          <img
            src="/images/hero.png"
            alt="Nava Bloom botanicals"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
          <span className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider text-white"
            style={{ backgroundColor: "#4A6741" }}>
            Everyday Herbal
          </span>
          <h1 className="mb-6 font-heading text-5xl font-medium leading-tight text-stone-900 md:text-6xl">
            {brand.name}
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-stone-700">
            {brand.tagline}
          </p>
          <a
            href="#products"
            className="inline-block rounded-lg px-8 py-3 font-medium text-white transition hover:opacity-90"
            style={{ backgroundColor: "#4A6741" }}
          >
            Shop the Collection
          </a>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-12 text-center font-heading text-3xl font-medium text-stone-900">
          Our Formulas
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 font-heading text-2xl font-medium text-stone-900">
            Why Nava Bloom?
          </h2>
          <div className="grid gap-8 text-left sm:grid-cols-3">
            {[
              ["Clean Botanicals", "Formulas built around time-honored herbs, without unnecessary fillers."],
              ["Women-First", "Every product is chosen for the hormonal lifecycle moments women navigate."],
              ["Transparent Pricing", "Retail prices with clear per-serving costs — no hidden subscriptions."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-xl border border-stone-100 p-6">
                <h3 className="mb-2 font-heading text-lg font-medium text-stone-900">{title}</h3>
                <p className="text-sm text-stone-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
