import type { MetadataRoute } from "next";
import { allProducts, categories, company } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${company.domain}`;
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/quote/`, priority: 0.8 },
    ...categories.map((c) => ({ url: `${base}/category/${c.slug}/`, priority: 0.8 })),
    ...allProducts.map((p) => ({ url: `${base}/product/${p.slug}/`, priority: 0.6 })),
  ];
}
