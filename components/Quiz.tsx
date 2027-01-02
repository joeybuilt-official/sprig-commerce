"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Product, formatPrice } from "@/lib/data";

type QuizProps = {
  products: Product[];
};

type Option = {
  label: string;
  slug: string;
  note: string;
};

const questions = [
  {
    title: "Where are you right now?",
    subtitle: "Pick the season that sounds most like your body today.",
    options: [
      { label: "Perimenopause or menopause transition", slug: "harmony", note: "Cycles, temperature, sleep, and mood are shifting." },
      { label: "My cycle feels unpredictable", slug: "daily-balance", note: "You want a steady daily baseline." },
      { label: "Stress and sleep are running the show", slug: "calm-and-clear", note: "Your nervous system needs a softer landing." },
      { label: "I want a daily foundation", slug: "radiant-woman", note: "Energy, skin, hair, and overall wellness." },
      { label: "I want more energy and vitality", slug: "feminine-vitality", note: "You want to feel more like yourself." },
    ] as Option[],
  },
  {
    title: "What matters most right now?",
    subtitle: "There is no wrong answer. Start where the need is loudest.",
    options: [
      { label: "Feeling steady through change", slug: "harmony", note: "A grounding daily ritual." },
      { label: "A simple daily routine", slug: "daily-balance", note: "One formula, every day." },
      { label: "A softer landing at night", slug: "calm-and-clear", note: "Wind-down and calm." },
      { label: "Energy and healthy appearance", slug: "radiant-woman", note: "A daily herbal foundation." },
      { label: "Feeling more like myself", slug: "feminine-vitality", note: "A traditional women's tonic." },
    ] as Option[],
  },
  {
    title: "How do you want to start?",
    subtitle: "You can change either option later.",
    options: [
      { label: "One bottle", slug: "one-time", note: "30-day supply. No commitment." },
      { label: "Subscribe & save 15%", slug: "subscription", note: "Delivered every 30 days, timed to run-out. Pause or cancel anytime." },
    ] as Option[],
  },
];

export function Quiz({ products }: QuizProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Option[]>([]);

  const result = useMemo(() => {
    if (answers.length < 2) return null;
    const counts = new Map<string, number>();
    answers.slice(0, 2).forEach((answer) => {
      counts.set(answer.slug, (counts.get(answer.slug) ?? 0) + 1);
    });
    const topSlug = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    return products.find((p) => p.slug === topSlug) ?? products[0] ?? null;
  }, [answers, products]);

  if (step >= questions.length && result) {
    const subscription = answers[2]?.slug === "subscription";
    const price = subscription ? result.subscriptionPrice : result.retailPrice;

    return (
      <div className="mx-auto max-w-2xl px-6 py-16">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-stone-500">Your match</p>
        <h1 className="mb-4 font-heading text-3xl font-medium text-stone-900">
          Start with {result.customerName}.
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-stone-600">
          Based on your answers, this is the formula that fits the season you described. One bottle is a
          30-day supply. Give it 30 days of consistent use before judging fit.
        </p>

        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-center gap-4">
            <img
              src={`/images/${result.slug === "calm-and-clear" ? "calm-clear" : result.slug}.webp`}
              alt={result.customerName}
              width={120}
              height={120}
              className="h-24 w-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{result.category}</p>
              <p className="font-heading text-xl font-medium text-stone-900">{result.customerName}</p>
              <p className="text-sm text-stone-600">{result.shortDescription}</p>
              <p className="mt-1 text-sm font-medium text-stone-900">
                {formatPrice(price)} · {subscription ? "Subscription" : "One-time"}
              </p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link
              href={`/products/${result.slug}`}
              className="rounded-lg px-5 py-3 text-center text-sm font-medium text-white"
              style={{ backgroundColor: "#4A6741" }}
            >
              View {result.customerName}
            </Link>
            <button
              onClick={() => {
                setStep(0);
                setAnswers([]);
              }}
              className="rounded-lg border border-stone-300 px-5 py-3 text-sm font-medium text-stone-800"
            >
              Start over
            </button>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-stone-500">
          If you are pregnant, nursing, taking medication, or have a medical condition, consult your
          healthcare provider before use. These statements have not been evaluated by the Food and Drug
          Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
        </p>
      </div>
    );
  }

  const question = questions[step];

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-stone-500">
        Find your formula · {step + 1} of {questions.length}
      </p>
      <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${((step + 1) / questions.length) * 100}%`, backgroundColor: "#4A6741" }}
        />
      </div>

      <h1 className="mb-2 font-heading text-3xl font-medium text-stone-900">{question.title}</h1>
      <p className="mb-8 text-sm text-stone-600">{question.subtitle}</p>

      <div className="space-y-3">
        {question.options.map((option) => (
          <button
            key={option.label}
            onClick={() => {
              setAnswers((prev) => {
                const next = [...prev];
                next[step] = option;
                return next;
              });
              setStep((s) => s + 1);
            }}
            className="w-full rounded-xl border border-stone-200 bg-white p-4 text-left transition hover:border-[#4A6741] hover:shadow-sm"
          >
            <span className="block text-sm font-medium text-stone-900">{option.label}</span>
            <span className="mt-1 block text-xs text-stone-600">{option.note}</span>
          </button>
        ))}
      </div>

      {step > 0 && (
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="mt-6 text-sm text-stone-500 underline"
        >
          Back
        </button>
      )}
    </div>
  );
}
