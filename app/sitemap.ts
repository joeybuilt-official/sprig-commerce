import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/data";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://navabloom.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const staticRoutes = ["", "/about", "/faq", "/contact", "/shipping-returns", "/cart", "/quiz"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
      priority: route === "" ? 1.0 : 0.6,
    })),
    ...products.map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
