import { getProducts } from "@/lib/data";
import { Quiz } from "@/components/Quiz";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Find Your Formula | Nava Bloom",
  description:
    "Answer three quick questions and find the Nava Bloom formula that fits your hormonal season.",
};

export default async function QuizPage() {
  const products = await getProducts();
  return <Quiz products={products} />;
}
