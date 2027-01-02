"use client";

import { useState } from "react";

type ReviewFormProps = {
  productSlug: string;
  productName: string;
};

export function ReviewForm({ productSlug, productName }: ReviewFormProps) {
  const [rating, setRating] = useState(5);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("saving");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug,
          customerName: name,
          email,
          rating,
          title,
          body,
          website,
        }),
      });
      if (!response.ok) throw new Error("failed");
      setStatus("done");
      setName("");
      setEmail("");
      setTitle("");
      setBody("");
      setRating(5);
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-5">
        <p className="font-medium text-stone-900">Thank you — your review is in.</p>
        <p className="mt-1 text-sm text-stone-600">
          We read every review before publishing it. Yours will appear once it’s approved.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-xl border border-stone-200 bg-white p-5">
      <p className="mb-1 font-medium text-stone-900">Write a review for {productName}</p>
      <p className="mb-4 text-sm text-stone-600">
        Tell other women what your experience has been. We publish honest reviews, positive or not.
      </p>

      <div className="mb-4">
        <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500">Rating</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`${value} star${value === 1 ? "" : "s"}`}
              className={`text-2xl leading-none ${value <= rating ? "text-[#4A6741]" : "text-stone-300"}`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-500"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500">Email (not published)</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-500"
          />
        </label>
      </div>

      <label className="mt-3 block text-sm">
        <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500">Review title</span>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-500"
        />
      </label>

      <label className="mt-3 block text-sm">
        <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500">Your review</span>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows={4}
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-stone-500"
        />
      </label>

      {/* Honeypot */}
      <label className="hidden">
        Website
        <input value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
      </label>

      {status === "error" && (
        <p className="mt-3 text-sm text-red-600">Something went wrong. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === "saving"}
        className="mt-4 rounded-lg px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60"
        style={{ backgroundColor: "#4A6741" }}
      >
        {status === "saving" ? "Saving…" : "Submit review"}
      </button>
    </form>
  );
}
