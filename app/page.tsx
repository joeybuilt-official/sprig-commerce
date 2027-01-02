import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { brand, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden" style={{ backgroundColor: "#F3E9DC" }}>
        <div className="absolute inset-0 opacity-30">
          <picture>
            <source srcSet="/images/hero.webp" type="image/webp" />
            <img
              src="/images/hero.png"
              alt="Nava Bloom botanicals"
              width={1600}
              height={900}
              className="h-full w-full object-cover"
            />
          </picture>
        </div>
        <div className="relative mx-auto max-w-4xl px-6 py-16 text-center md:py-20">
          <span className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider text-white"
            style={{ backgroundColor: "#4A6741" }}>
            Nava Bloom
          </span>
          <h1 className="mb-5 font-heading text-4xl font-medium leading-tight text-stone-900 md:text-6xl">
            Herbal support for the transition years.
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-stone-700">
            Traditional whole-herb formulas for perimenopause, cycle changes, stress, and daily wellness.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
            <a
              href="#products"
              className="inline-block rounded-lg px-8 py-3 font-medium text-white transition hover:opacity-90"
              style={{ backgroundColor: "#4A6741" }}
            >
              Shop the Collection
            </a>
            <Link href="/quiz" className="text-sm font-medium underline" style={{ color: "#4A6741" }}>
              Take the 60-second quiz
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-stone-600">
            <span>Made in USA</span>
            <span aria-hidden="true">·</span>
            <span>GMP-certified facility</span>
            <span aria-hidden="true">·</span>
            <span>Whole herbs, no fillers</span>
            <span aria-hidden="true">·</span>
            <span>30-day supply</span>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-200 bg-white py-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 text-center sm:grid-cols-3">
          {[
            ["Clean botanicals", "Formulas built around time-honored herbs, without unnecessary fillers."],
            ["Women-first", "Chosen for the hormonal lifecycle moments women actually navigate."],
            ["Clear pricing", "Straight retail prices and subscription savings. No hidden fees."],
          ].map(([title, text]) => (
            <div key={title}>
              <p className="mb-1 font-heading text-lg font-medium text-stone-900">{title}</p>
              <p className="text-sm text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-3 text-center font-heading text-3xl font-medium text-stone-900">
          Our Formulas
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-sm text-stone-600">
          Five formulas, each designed for a different part of the hormonal journey. Start where you are.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-stone-200 bg-white p-6 text-center">
          <h3 className="mb-2 font-heading text-xl font-medium text-stone-900">Not sure where to start?</h3>
          <p className="mx-auto mb-4 max-w-xl text-sm text-stone-600">
            Answer three quick questions and we’ll point you to the formula that fits your season.
          </p>
          <Link
            href="/quiz"
            className="inline-block rounded-lg px-6 py-3 text-sm font-medium text-white"
            style={{ backgroundColor: "#4A6741" }}
          >
            Find Your Formula
          </Link>
        </div>
      </section>

      <section className="border-t border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-center font-heading text-2xl font-medium text-stone-900">
            How to choose
          </h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              ["1", "Notice what your body is asking for", "Perimenopause transition? Daily balance? Stress and sleep? Pick the formula that meets the moment."],
              ["2", "Start with one bottle", "Take two capsules daily. Give it 30 days of consistent use."],
              ["3", "Adjust as you go", "Add a complementary formula or switch when your needs change."],
            ].map(([step, title, text]) => (
              <div key={step} className="rounded-xl border border-stone-100 p-6">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold text-white" style={{ backgroundColor: "#4A6741" }}>
                  {step}
                </div>
                <h3 className="mb-2 font-heading text-lg font-medium text-stone-900">{title}</h3>
                <p className="text-sm text-stone-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200 py-16" style={{ backgroundColor: "#F3E9DC" }}>
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 font-heading text-2xl font-medium text-stone-900">
            Why Nava Bloom?
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-sm leading-relaxed text-stone-700">
            Most hormonal health products either overpromise or hide behind confusing labels. We chose simple,
            traditional whole-herb formulas and paired them with clear, honest guidance.
          </p>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-stone-700">
            Every batch is sourced through our trusted herbal supplier, made in the USA in a GMP-certified facility,
            and formulated without unnecessary fillers.
          </p>
          <Link href="/about" className="text-sm font-medium underline" style={{ color: "#4A6741" }}>
            Read our story
          </Link>
        </div>
      </section>

      <section className="border-t border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-8 text-center font-heading text-2xl font-medium text-stone-900">
            Common questions
          </h2>
          <div className="space-y-6">
            {[
              ["Are these products safe?", "Our formulas are made with traditional whole herbs in a GMP-certified facility. If you are pregnant, nursing, taking medication, or have a medical condition, consult your healthcare provider before use."],
              ["How long until I feel a difference?", "Herbal support is gradual. Most women give it 30 days of consistent use. Individual experiences vary."],
              ["Can I take more than one formula?", "Yes. Many customers pair Harmony with Calm & Clear, or Daily Balance with Radiant Woman. Start one at a time and see how you feel."],
              ["Do you offer subscriptions?", "Yes — subscribe and save 15% with delivery every 30 days, timed to when you run out. Pause, skip, or cancel anytime."],
            ].map(([q, a]) => (
              <div key={q}>
                <h3 className="mb-1 font-heading text-base font-medium text-stone-900">{q}</h3>
                <p className="text-sm leading-relaxed text-stone-600">{a}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/faq" className="text-sm font-medium underline" style={{ color: "#4A6741" }}>
              See all FAQs
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200 py-16" style={{ backgroundColor: "#F3E9DC" }}>
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="mb-3 font-heading text-2xl font-medium text-stone-900">
            Join the Nava Bloom list
          </h2>
          <p className="mb-6 text-sm text-stone-700">
            Early access to new formulas, practical hormonal health notes, and a first-order discount. No noise.
          </p>
          <form className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm outline-none focus:border-stone-500"
            />
            <button
              type="submit"
              className="rounded-lg px-6 py-3 text-sm font-medium text-white"
              style={{ backgroundColor: "#4A6741" }}
            >
              Join
            </button>
          </form>
          <p className="mt-3 text-xs text-stone-500">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}
