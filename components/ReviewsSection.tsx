import { createClient } from "@supabase/supabase-js";
import { ReviewForm } from "@/components/ReviewForm";

type Review = {
  id: string;
  customer_name: string;
  rating: number;
  title: string | null;
  body: string;
  created_at: string;
};

type ReviewsSectionProps = {
  productSlug: string;
  productName: string;
};

async function getReviews(productSlug: string): Promise<Review[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data } = await supabase
    .from("product_reviews")
    .select("id, customer_name, rating, title, body, created_at")
    .eq("product_slug", productSlug)
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(20);

  return (data as Review[] | null) ?? [];
}

function Stars({ rating }: { rating: number }) {
  return (
    <span aria-label={`${rating} out of 5 stars`} className="text-sm" style={{ color: "#4A6741" }}>
      {"★".repeat(rating)}
      <span className="text-stone-300">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

export async function ReviewsSection({ productSlug, productName }: ReviewsSectionProps) {
  const reviews = await getReviews(productSlug);
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

  return (
    <section className="mt-12 border-t border-stone-200 pt-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl font-medium text-stone-900">Reviews</h2>
          {reviews.length > 0 ? (
            <p className="mt-1 text-sm text-stone-600">
              <Stars rating={Math.round(average)} /> {average.toFixed(1)} · {reviews.length} review
              {reviews.length === 1 ? "" : "s"}
            </p>
          ) : (
            <p className="mt-1 text-sm text-stone-600">
              No reviews yet. Be the first to tell other women what you think.
            </p>
          )}
        </div>
      </div>

      {reviews.length > 0 && (
        <div className="mb-8 space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="rounded-xl border border-stone-200 bg-white p-5">
              <div className="mb-1 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-stone-900">{review.customer_name}</p>
                <Stars rating={review.rating} />
              </div>
              {review.title && <p className="mb-1 font-medium text-stone-900">{review.title}</p>}
              <p className="text-sm leading-relaxed text-stone-600">{review.body}</p>
              <p className="mt-2 text-xs text-stone-400">
                {new Date(review.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="max-w-2xl">
        <ReviewForm productSlug={productSlug} productName={productName} />
      </div>
    </section>
  );
}
